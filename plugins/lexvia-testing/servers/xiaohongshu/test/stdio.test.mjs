import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createInterface } from "node:readline";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("installed bundle returns traceable results for five supplied links", { timeout: 15000 }, async t => {
  const plugin = fileURLToPath(new URL("../../../", import.meta.url));
  const manifest = JSON.parse(await readFile(path.join(plugin, ".codex-plugin/plugin.json"), "utf8"));
  const config = JSON.parse(await readFile(path.join(plugin, manifest.mcpServers), "utf8"));
  const launch = config.mcpServers.xiaohongshu;
  const installed = await mkdtemp(path.join(tmpdir(), "xhs-plugin-test-"));
  t.after(() => rm(installed, { recursive: true, force: true }));
  const entry = launch.args[0];
  await mkdir(path.dirname(path.join(installed, entry)), { recursive: true });
  await copyFile(path.join(plugin, entry), path.join(installed, entry));

  const full = await readFile(new URL("fixtures/note.html", import.meta.url), "utf8");
  const preview = await readFile(new URL("fixtures/preview.html", import.meta.url), "utf8");
  const urls = [1, 2, 3, 4, 5].map(i => "https://www.xiaohongshu.com/explore/" + String(i).padStart(24, "0"));
  const responses = {
    [urls[0]]: [200, full], [urls[1]]: [200, preview], [urls[2]]: [410, ""],
    [urls[3]]: [302, "", "/login"], [urls[4]]: [200, full],
  };
  // Substitute the transport only in this child. Run the real bundled tool and parser.
  const preload = path.join(installed, "fixture.cjs");
  await writeFile(preload, "const responses = " + JSON.stringify(responses) + ";\n" +
    "globalThis.fetch = async url => { const [status, body, location] = responses[url.href]; " +
    "return new Response(body, { status, headers: location ? { location } : { 'content-type': 'text/html' } }); };");
  const child = spawn(launch.command, ["--require", preload, ...launch.args], {
    cwd: path.resolve(installed, launch.cwd), stdio: ["pipe", "pipe", "inherit"],
  });
  t.after(() => child.kill());
  const lines = createInterface({ input: child.stdout })[Symbol.asyncIterator]();
  let id = 0;
  async function call(method, params) {
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: ++id, method, params }) + "\n");
    for (;;) {
      const line = await lines.next();
      assert.equal(line.done, false, "server exited unexpectedly");
      const reply = JSON.parse(line.value);
      if (reply.id === id) {
        assert.ok(!reply.error, JSON.stringify(reply.error));
        return reply.result;
      }
    }
  }
  const init = await call("initialize", {
    protocolVersion: "2025-11-25", capabilities: {}, clientInfo: { name: "fixture-test", version: "1" },
  });
  assert.equal(init.serverInfo.name, "xiaohongshu-mcp-server");
  child.stdin.write('{"jsonrpc":"2.0","method":"notifications/initialized"}\n');
  const tools = (await call("tools/list", {})).tools;
  assert.deepEqual(tools.map(tool => tool.name), ["xhs_get_note"]);
  assert.equal(tools[0].annotations.readOnlyHint, true);
  const rows = [];
  for (const url of urls) {
    const response = await call("tools/call", { name: "xhs_get_note", arguments: { url } });
    assert.ok(!response.isError);
    assert.equal(response.structuredContent.source_url, url);
    rows.push(response.structuredContent);
  }
  assert.deepEqual(rows.map(r => r.status), ["full", "preview", "unavailable", "unavailable", "full"]);
  assert.deepEqual(rows.filter(r => r.text?.includes("CoE")).map(r => r.source_url), [urls[0], urls[4]]);
  assert.deepEqual(rows.filter(r => r.text === null).map(r => r.reason), ["http_410", "access_required"]);
  child.stdin.end();
});
