import { strict as assert } from "node:assert";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { getNote } from "../build/note.js";

const id = "abcde1234567890123456789";
const other = "bacde1234567890123456789";
const direct = "https://www.xiaohongshu.com/explore/" + id;
const localized = "https://www.rednote.com/zh/discovery/item/" + id;
const short = "https://xhslink.com/o/example";
const full = await readFile(new URL("./fixtures/note.html", import.meta.url), "utf8");
const preview = await readFile(new URL("./fixtures/preview.html", import.meta.url), "utf8");
const html = text => new Response(text, { headers: { "content-type": "text/html; charset=UTF-8" } });
const redirect = location => new Response(null, { status: 302, headers: { location } });

function sequence(...steps) {
  const requests = [];
  return { requests, async fetch(url, options) {
    assert.equal(options.redirect, "manual");
    assert.equal(new Headers(options.headers).has("cookie"), false);
    requests.push(url.href);
    assert.ok(steps.length, "unexpected request");
    return steps.shift()();
  } };
}

test("an HTTP short link resolves across the two official domains, preserving text and source", async () => {
  const share = direct + "?xsec_token=example";
  const mock = sequence(() => redirect(share), () => redirect(localized), () => html(full));
  const note = await getNote(short.replace("https:", "http:"), undefined, mock.fetch);
  assert.deepEqual(mock.requests, [short, share, localized]);
  assert.equal(note.source_url, short);
  assert.equal(note.canonical_url, direct);
  assert.equal(note.note_id, id);
  assert.equal(note.status, "full");
  assert.equal(note.title, "学生签证资料 📝");
  assert.equal(note.text, "整理了 CoE & 学校证明。\n大家还会准备什么？📚");
});

test("metadata stays a preview and user excerpts retain separate provenance", async () => {
  const note = await getNote(localized, "用户粘贴的正文", async () => html(preview));
  assert.equal(note.status, "preview");
  assert.equal(note.text, "准备哪些文件？还有哪些费用？…");
  assert.equal(note.supplied_text, "用户粘贴的正文");
});

test("partial captions and hidden elements cannot produce a full result", async () => {
  const truncated = await getNote(direct, undefined, async () => html('<div id="detail-desc">仅供预览…</div>'));
  assert.equal(truncated.status, "preview");
  const hidden = await getNote(direct, undefined, async () => html('<div hidden><div id="detail-desc">旧正文</div></div>'));
  assert.equal(hidden.status, "unavailable");
});

test("login, generic landing, removed and rate-limited pages give no retrieved text", async () => {
  const cases = [
    [() => redirect("/login?redirect=/explore/" + id), "access_required"],
    [() => html('<meta property="og:title" content="Log in - rednote - share, connect, love">'), "access_page"],
    [() => html('<meta property="og:title" content="rednote - Your lifestyle guide">'), "no_public_note"],
    [() => new Response(null, { status: 410 }), "http_410"],
    [() => new Response(null, { status: 429 }), "http_429"],
  ];
  for (const [response, reason] of cases) {
    const mock = sequence(response);
    const note = await getNote(direct, "用户转述", mock.fetch);
    assert.equal(note.status, "unavailable");
    assert.equal(note.reason, reason);
    assert.equal(note.text, null);
    assert.equal(note.supplied_text, "用户转述");
    assert.deepEqual(mock.requests, [direct]);
  }
});

test("rejects other domains, credentials, ports, and non-note pages before fetching", async () => {
  for (const input of ["https://example.org", "https://rednote.com.example.org", "https://xhslink.com@localhost/x",
    "https://me:x@xhslink.com/x", "https://xhslink.com:3333/x", "ftp://xhslink.com/x", "https://www.rednote.com/login"]) {
    const mock = sequence();
    await assert.rejects(getNote(input, undefined, mock.fetch));
    assert.deepEqual(mock.requests, []);
  }
});

test("stops loops, external redirects, and redirects or metadata claiming a different note", async () => {
  for (const [response, reason] of [
    [() => redirect(short), "redirect_limit"],
    [() => redirect("https://example.org/external"), "unsupported_redirect"],
  ]) {
    const mock = sequence(response);
    const note = await getNote(short, undefined, mock.fetch);
    assert.equal(note.reason, reason);
    assert.equal(note.canonical_url, null);
    assert.deepEqual(mock.requests, [short]);
  }
  for (const response of [() => redirect(direct.replace(id, other)),
    () => html('<link rel="canonical" href="' + direct.replace(id, other) + '">' + full)]) {
    assert.equal((await getNote(direct, undefined, sequence(response).fetch)).reason, "note_id_mismatch");
  }
});

test("read failures and oversized bodies cannot appear as successfully retrieved notes", async () => {
  const failed = await getNote(direct, undefined, async () => { throw new TypeError("fetch failed"); });
  assert.equal(failed.reason, "network_error");
  const large = await getNote(direct, undefined, async () => html("X".repeat(2097153)));
  assert.equal(large.reason, "response_too_large");
  assert.equal(large.text, null);
});
