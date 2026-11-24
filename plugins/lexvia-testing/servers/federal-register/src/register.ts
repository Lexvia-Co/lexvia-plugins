import { z } from "zod/v4";

const api = "https://api.prod.legislation.gov.au/v1/";
const website = "https://www.legislation.gov.au";
const registerId = z.string().regex(/^[A-Z]\d{4}[A-Z]\d{5}$/);
const timestamp = z.iso.datetime({ local: true, offset: true });

const titlePage = z.object({
  "@odata.count": z.number().int().nonnegative(),
  value: z.array(z.object({
    id: registerId,
    name: z.string().min(1),
    collection: z.string(),
    status: z.string(),
  })),
});

const versionRecord = z.object({
  titleId: registerId,
  registerId: registerId.nullable(),
  name: z.string().min(1),
  start: timestamp,
  end: timestamp.nullable(),
  registeredAt: timestamp.nullable(),
  compilationNumber: z.string().nullable(),
  // The /find endpoint serializes the documented status enum by ordinal.
  status: z.union([z.literal([0, 1, 2, 3]), z.enum(["InForce", "Ceased", "Repealed", "NeverEffective"])]),
});

async function readRecord<T>(url: URL, schema: z.ZodType<T>, allowMissing = false) {
  const signal = AbortSignal.timeout(15_000);
  let response: Response;
  try {
    response = await fetch(url, { headers: { Accept: "application/json" }, redirect: "error", signal });
  } catch {
    throw new Error("Could not reach the Federal Register. Check the network connection and retry.");
  }
  if (response.status === 404 && allowMissing) return null;
  if (!response.ok) {
    throw new Error(`Federal Register request failed (HTTP ${response.status}). Retry later or check legislation.gov.au.`);
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new Error("The Federal Register response could not be read. Retry the request.");
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) throw new Error("The Federal Register returned unexpected fields. Check the record on legislation.gov.au.");
  return parsed.data;
}

async function findTitles(filter: string, limit: number, offset: number) {
  const url = new URL("titles", api);
  url.search = new URLSearchParams({
    "$filter": filter,
    "$select": "id,name,collection,status",
    "$orderby": "name,id",
    "$skip": String(offset),
    "$top": String(limit),
    "$count": "true",
  }).toString();
  // A missing collection endpoint is an upstream failure, even for an empty search.
  return (await readRecord(url, titlePage))!;
}

export async function searchTitles(query: string, limit: number, offset: number) {
  const term = query.trim();
  if (term.length < 2 || term.length > 200) throw new Error("Enter a title or phrase of 2 to 200 characters.");
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) throw new Error("Choose a limit of 1 to 50.");
  if (!Number.isInteger(offset) || offset < 0 || offset > 2_147_483_646) throw new Error("Use a non-negative page offset within range.");

  // URL escaping and OData string-literal escaping are separate steps.
  const literal = "'" + term.replaceAll("'", "''") + "'";
  const byId = registerId.safeParse(term.toUpperCase()).success;
  let page = await findTitles(byId ? `id eq '${term.toUpperCase()}'` : `name eq ${literal}`, limit, offset);
  if (page["@odata.count"] === 0 && !byId) {
    page = await findTitles(`contains(name,${literal})`, limit, offset);
  }
  const titles = page.value.map(row => ({
    titleId: row.id,
    name: row.name,
    collection: row.collection,
    status: row.status,
    url: `${website}/${row.id}`,
  }));
  const next = offset + titles.length;
  return { titles, nextOffset: titles.length > 0 && next < page["@odata.count"] ? next : null };
}

export async function getVersion(titleId: string, asOf: string) {
  const id = titleId.trim().toUpperCase();
  if (!registerId.safeParse(id).success) throw new Error("Use the title ID returned by frl_search_titles.");
  if (!z.iso.date().safeParse(asOf).success) throw new Error("Use a valid calendar date in YYYY-MM-DD format.");
  const url = new URL(`versions/find(titleid='${id}',asat=${asOf})`, api);
  const record = await readRecord(url, versionRecord, true);
  const result = { titleId: id, asOf };
  if (record && record.titleId !== id) throw new Error("The Federal Register returned a different title. Check the title ID and retry.");
  // Repeal and cessation appear as dated status entries, even with an HTTP 200.
  if (!record || !record.registerId || (record.status !== 0 && record.status !== "InForce")) {
    return { ...result, version: null };
  }
  // A day-only URL can name the wrong compilation when the text changes mid-day.
  const citation = record.registerId === id ? `${website}/${id}/asmade` : `${website}/Details/${record.registerId}`;
  return {
    ...result,
    version: {
      registerId: record.registerId,
      name: record.name,
      compilationNumber: record.compilationNumber,
      start: record.start,
      end: record.end,
      registeredAt: record.registeredAt,
      url: citation,
    },
  };
}
