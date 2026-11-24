import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { copyFile, mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createInterface } from "node:readline";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const plugin = fileURLToPath(new URL("../../../", import.meta.url));

test("packaged plugin starts without node_modules and serves both MCP tools", { timeout: 45000 }, async (t) => {
  const manifest = JSON.parse(await readFile(path.join(plugin, ".codex-plugin/plugin.json"), "utf8"));
  const config = JSON.parse(await readFile(path.join(plugin, manifest.mcpServers), "utf8"));
  const launch = config.mcpServers["federal-register"];
  const installed = await mkdtemp(path.join(tmpdir(), "frl-stdio-"));
  t.after(() => rm(installed, { recursive: true, force: true }));

  const [entry] = launch.args;
  await mkdir(path.dirname(path.join(installed, entry)), { recursive: true });
  await copyFile(path.join(plugin, entry), path.join(installed, entry));
  const child = spawn(launch.command, launch.args, { cwd: path.resolve(installed, launch.cwd), stdio: ["pipe", "pipe", "inherit"] });
  t.after(() => child.kill());
  const lines = createInterface({ input: child.stdout })[Symbol.asyncIterator]();
  let requestId = 0;

  async function request(method, params) {
    const id = ++requestId;
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
    for (;;) {
      const line = await lines.next();
      assert.equal(line.done, false, `Server exited before answering ${method}`);
      const message = JSON.parse(line.value);
      if (message.id === id) return message;
    }
  }

  const init = await request("initialize", {
    protocolVersion: "2025-11-25", capabilities: {}, clientInfo: { name: "package-test", version: "1" },
  });
  assert.equal(init.result.serverInfo.name, "federal-register-mcp-server");
  child.stdin.write('{"jsonrpc":"2.0","method":"notifications/initialized"}\n');
  const listed = await request("tools/list", {});
  assert.deepEqual(listed.result.tools.map(tool => tool.name).sort(), ["frl_get_version", "frl_search_titles"]);
  for (const tool of listed.result.tools) {
    assert.equal(tool.annotations.readOnlyHint, true);
    assert.equal(tool.outputSchema.type, "object");
  }

  const invalid = await request("tools/call", {
    name: "frl_get_version", arguments: { title_id: "F1996B03551", as_of: "2024-02-31" },
  });
  assert.ok(invalid.error || invalid.result?.isError, "Impossible dates must fail validation");

  if (process.env.FRL_LIVE_TEST === "1") {
    const search = await request("tools/call", {
      name: "frl_search_titles", arguments: { query: "Migration Regulations 1994" },
    });
    assert.ok(!search.result.isError, JSON.stringify(search.result.content));
    const title = search.result.structuredContent.titles.find(item => item.name === "Migration Regulations 1994");
    assert.equal(title?.titleId, "F1996B03551");
    const lookup = await request("tools/call", {
      name: "frl_get_version", arguments: { title_id: title.titleId, as_of: "2024-12-07" },
    });
    assert.ok(!lookup.result.isError, JSON.stringify(lookup.result.content));
    assert.equal(lookup.result.structuredContent.version.registerId, "F2024C01266");
    assert.equal(Number(lookup.result.structuredContent.version.compilationNumber), 270);
  }
  child.stdin.end();
});
