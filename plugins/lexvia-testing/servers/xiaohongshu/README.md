# Xiaohongshu note reader

Enable the Development plugin in Codex with Node.js 20 or newer on your path. It includes a standalone stdio server with one read-only tool, `xhs_get_note`. It reads the public caption or page preview at a supplied note link. Public lookups require no account or API key.

Give Codex the links and ask, “Which of these five posts ask about the same visa documents? Cite each original link and identify any posts you could only preview or could not read.”

## Tool inputs

| Input | Meaning |
| --- | --- |
| `url` | A direct `xiaohongshu.com` or `rednote.com` note link, including localized links, or an `xhslink.com` share URL. Paste the URL itself. |
| `supplied_text` | Optional text you copied from the note. The server keeps it separate from the retrieved caption. |

## Reading the result

| Status | Evidence available |
| --- | --- |
| `full` | Caption text from the public note body. Photos, audio, and video are outside the caption. |
| `preview` | The public page exposed metadata, a title, or a partial caption. |
| `unavailable` | The server could not retrieve public note content. The `reason` identifies a login redirect, HTTP status, timeout, or another retrieval issue. |

Use `source_url` for citations. It preserves the supplied share parameters and language path. The normalized `canonical_url` and `note_id` let you recognize duplicates across link formats. A short link that cannot be resolved has neither field. `supplied_text` keeps its user-provided provenance even when the public page is inaccessible.

## Development

Run the following from this directory.

~~~sh
npm ci
npm test
~~~

The build produces `dist/server.cjs` and the bundled license notices. The tests exercise URL handling, HTML extraction, and a five-link comparison through a clean copy of the bundled server using offline fixtures. For a live check, point an MCP client at `node dist/server.cjs` and call `xhs_get_note` with a current share link. Public results can vary by region and time.
