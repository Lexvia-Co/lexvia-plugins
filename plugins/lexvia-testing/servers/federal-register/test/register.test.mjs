import assert from "node:assert/strict";
import test from "node:test";
import { getVersion, searchTitles } from "../build/register.js";

const title = { id: "F1996B03551", name: "Migration Regulations 1994", collection: "LegislativeInstrument", status: "InForce" };
const compilation = {
  titleId: title.id,
  registerId: "F2024C01266",
  name: title.name,
  compilationNumber: "270",
  start: "2024-12-07T00:00:00",
  end: "2024-12-12T15:17:00",
  registeredAt: "2024-12-19T16:23:36.4988308",
  status: 0,
};

test("exact title wins over hundreds of references in amendment titles", async t => {
  const fetch = t.mock.method(globalThis, "fetch", async url => {
    assert.equal(url.searchParams.get("$filter"), "name eq 'Migration Regulations 1994'");
    return Response.json({ "@odata.count": 1, value: [title] });
  });
  const page = await searchTitles(" Migration Regulations 1994 ", 10, 0);
  assert.equal(fetch.mock.callCount(), 1);
  assert.equal(page.titles[0].titleId, title.id);
  assert.equal(page.nextOffset, null);
});

test("partial title searches escape apostrophes and page in a deterministic order", async t => {
  const filters = [];
  t.mock.method(globalThis, "fetch", async url => {
    filters.push(url.searchParams.get("$filter"));
    assert.equal(url.searchParams.get("$orderby"), "name,id");
    assert.equal(url.searchParams.get("$skip"), "2");
    assert.equal(url.searchParams.get("$top"), "1");
    return Response.json(filters.length === 1 ? { "@odata.count": 0, value: [] } : { "@odata.count": 4, value: [title] });
  });
  const page = await searchTitles("Children's", 1, 2);
  assert.deepEqual(filters, ["name eq 'Children''s'", "contains(name,'Children''s')"]);
  assert.equal(page.nextOffset, 3);
});

test("asking past the last exact result keeps the same result set", async t => {
  const fetch = t.mock.method(globalThis, "fetch", () => Response.json({ "@odata.count": 1, value: [] }));
  assert.deepEqual(await searchTitles(title.name, 2, 1), { titles: [], nextOffset: null });
  assert.equal(fetch.mock.callCount(), 1);
});

test("historical lookup keeps registration separate from the exclusive intraday end", async t => {
  t.mock.method(globalThis, "fetch", url => {
    assert.equal(decodeURIComponent(url.pathname), "/v1/versions/find(titleid='F1996B03551',asat=2024-12-07)");
    return Response.json(compilation);
  });
  const { version } = await getVersion(title.id.toLowerCase(), "2024-12-07");
  assert.equal(version.end, "2024-12-12T15:17:00");
  assert.equal(version.registeredAt, "2024-12-19T16:23:36.4988308");
  assert.equal(version.url, "https://www.legislation.gov.au/Details/F2024C01266");
});

test("as-made records link to the original instrument even when a later compilation exists", async t => {
  t.mock.method(globalThis, "fetch", () => Response.json({ ...compilation, registerId: title.id, compilationNumber: "0" }));
  const { version } = await getVersion(title.id, "2024-12-07");
  assert.equal(version.url, "https://www.legislation.gov.au/F1996B03551/asmade");
});

test("no dated record and a repeal marker both produce an empty result", async t => {
  const fetch = t.mock.method(globalThis, "fetch", () => new Response(null, { status: 404 }));
  assert.equal((await getVersion(title.id, "1901-01-01")).version, null);
  fetch.mock.mockImplementation(() => Response.json({ ...compilation, registerId: null, registeredAt: null, status: 2 }));
  assert.equal((await getVersion(title.id, "2024-12-07")).version, null);
});

test("upstream failures and malformed records stay distinguishable from no matching version", async t => {
  const fetch = t.mock.method(globalThis, "fetch", () => new Response(null, { status: 503 }));
  await assert.rejects(getVersion(title.id, "2024-12-07"), /HTTP 503/);
  fetch.mock.mockImplementation(() => Response.json({}));
  await assert.rejects(getVersion(title.id, "2024-12-07"), /unexpected fields/);
});

test("invalid dates, IDs, and pagination fail before any HTTP request", async t => {
  const fetch = t.mock.method(globalThis, "fetch", () => { throw new Error("unexpected HTTP request"); });
  await assert.rejects(getVersion(title.id, "2025-02-29"), /valid calendar date/);
  await assert.rejects(getVersion("../Titles", "2024-12-07"), /title ID/);
  await assert.rejects(searchTitles("law", 0, 0), /limit/);
  await assert.rejects(searchTitles("law", 20, -1), /offset/);
  assert.equal(fetch.mock.callCount(), 0);
});
