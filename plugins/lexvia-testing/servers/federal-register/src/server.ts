import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { z } from "zod/v4";
import { getVersion, searchTitles } from "./register.js";

const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true };
const title = z.object({
  titleId: z.string(),
  name: z.string(),
  collection: z.string(),
  status: z.string(),
  url: z.url(),
});
const version = z.object({
  registerId: z.string(),
  name: z.string(),
  compilationNumber: z.string().nullable(),
  start: z.string().describe("Start of the version's effective period on the Register."),
  end: z.string().nullable().describe("Exclusive end of that period, when recorded. A replacement can begin partway through a day."),
  registeredAt: z.string().nullable().describe("Registration date or timestamp for this version."),
  url: z.url().describe("Official link to the cited version."),
});
const attribution = z.string();

async function toolResult<T extends object>(lookup: Promise<T>) {
  try {
    const data = await lookup;
    const date = new Date().toISOString().slice(0, 10);
    const structuredContent = {
      ...data,
      attribution: `Based on content from the Federal Register of Legislation at ${date}. For the latest information on Australian Government legislation please go to https://www.legislation.gov.au. Metadata selected and formatted under https://creativecommons.org/licenses/by/4.0/.`,
    };
    return { structuredContent, content: [{ type: "text" as const, text: JSON.stringify(structuredContent) }] };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Federal Register lookup failed. Try again.";
    return { isError: true, content: [{ type: "text" as const, text: message }] };
  }
}

function createServer() {
  const server = new McpServer({ name: "federal-register-mcp-server", version: "0.1.0" });
  server.registerTool("frl_search_titles", {
    title: "Search Commonwealth legislation titles",
    description: "Find Australian Federal Register titles by name or series ID. Returns exact matches when available, otherwise matches part of the title. Pass a titleId to frl_get_version. Use nextOffset to request another page.",
    inputSchema: z.object({
      query: z.string().trim().min(2).max(200).describe("Full or partial title, or a series ID, e.g. Migration Regulations 1994 or F1996B03551."),
      limit: z.number().int().min(1).max(50).default(10).describe("Maximum titles in one page."),
      offset: z.number().int().nonnegative().max(2147483646).default(0).describe("Number of matches to skip."),
    }),
    outputSchema: z.object({ titles: z.array(title), nextOffset: z.number().int().nullable(), attribution }),
    annotations: readOnly,
  }, ({ query, limit, offset }) => toolResult(searchTitles(query, limit, offset)));

  server.registerTool("frl_get_version", {
    title: "Find the version in force on a date",
    description: "Find the version recorded at the start of a Register calendar day. Returns its effective period, registration date, and citation link. A null version means no matching record. Individual provisions can have separate commencement or application rules.",
    inputSchema: z.object({
      title_id: z.string().trim().regex(/^[a-z][0-9]{4}[a-z][0-9]{5}$/i)
        .describe("Series title ID from frl_search_titles, e.g. F1996B03551."),
      as_of: z.iso.date().describe("Register calendar date in YYYY-MM-DD format, e.g. 2024-12-07."),
    }),
    outputSchema: z.object({ titleId: z.string(), asOf: z.string(), version: version.nullable(), attribution }),
    annotations: readOnly,
  }, ({ title_id, as_of }) => toolResult(getVersion(title_id, as_of)));

  return server;
}

serveStdio(createServer, { onerror: (error) => console.error(error.message) });
