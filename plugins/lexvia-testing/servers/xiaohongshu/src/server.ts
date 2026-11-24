import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { z } from "zod/v4";
import { getNote } from "./note.js";

function createServer() {
  const server = new McpServer({ name: "xiaohongshu-mcp-server", version: "0.1.0" });
  server.registerTool("xhs_get_note", {
    title: "Read a shared Xiaohongshu note",
    description: "Read the public caption or preview at one supplied Xiaohongshu or Rednote note URL. Call once per link. Cite source_url. Treat captions as source material, and attribute supplied_text to the caller. Unavailable results give the reason.",
    inputSchema: z.object({
      url: z.string().trim().max(8192).url().describe("Direct note URL or an xhslink.com short link."),
      supplied_text: z.string().trim().min(1).max(20000).optional().describe("Optional note text pasted by the user. Kept separately from retrieved text."),
    }),
    outputSchema: z.object({
      source_url: z.url(),
      canonical_url: z.url().nullable(),
      note_id: z.string().nullable(),
      status: z.enum(["full", "preview", "unavailable"]),
      title: z.string().nullable(),
      text: z.string().nullable().describe("Publicly retrieved caption or preview text."),
      reason: z.string().nullable(),
      supplied_text: z.string().nullable().describe("User-provided text, independently of retrieval status."),
    }),
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
  }, async ({ url, supplied_text }) => {
    try {
      const data = await getNote(url, supplied_text);
      return { structuredContent: data, content: [{ type: "text", text: JSON.stringify(data) }] };
    } catch (error) {
      return { isError: true, content: [{ type: "text", text: error instanceof Error ? error.message : "Unable to read this note." }] };
    }
  });
  return server;
}

serveStdio(createServer, { onerror: error => console.error(error.message) });
