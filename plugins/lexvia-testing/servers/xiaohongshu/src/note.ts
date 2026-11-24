import { parse, type DefaultTreeAdapterTypes as HTML } from "parse5";

const noteHosts = new Set(["xiaohongshu.com", "www.xiaohongshu.com", "rednote.com", "www.rednote.com"]);
const shortHosts = new Set(["xhslink.com", "www.xhslink.com"]);
const notePath = /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?(?:explore|discovery\/item)\/([0-9a-f]{24})\/?$/i;
const shortPath = /^\/(?:[a-zA-Z]\/)?[a-zA-Z0-9_-]{1,100}\/?$/;
const maxBytes = 2 * 1024 * 1024;
const maxText = 20000;

function noteId(url: URL) {
  return noteHosts.has(url.hostname) ? notePath.exec(url.pathname)?.[1].toLowerCase() : undefined;
}

function platformUrl(value: string, base?: URL) {
  const url = new URL(value, base);
  if ((!noteHosts.has(url.hostname) && !shortHosts.has(url.hostname)) ||
      !["https:", "http:"].includes(url.protocol) || url.username || url.password || url.port) {
    throw new Error("Use a Xiaohongshu or Rednote note URL, or an xhslink.com share link.");
  }
  url.protocol = "https:";
  url.hash = "";
  return url;
}

function isShort(url: URL) {
  return shortHosts.has(url.hostname) && shortPath.test(url.pathname);
}

function attribute(el: HTML.Element, name: string) {
  return el.attrs.find(a => a.name === name)?.value ?? "";
}

function hidden(el: HTML.Element) {
  return ["script", "style", "template", "noscript"].includes(el.tagName) ||
    el.attrs.some(a => a.name === "hidden") || attribute(el, "aria-hidden") === "true";
}

function visibleText(node: HTML.Node): string {
  if ("value" in node) return node.value;
  if (!("childNodes" in node)) return "";
  if ("tagName" in node) {
    if (hidden(node)) return "";
    if (node.tagName === "br") return "\n";
    if (node.tagName === "img") return attribute(node, "alt");
  }
  return node.childNodes.map(visibleText).join("") +
    ("tagName" in node && ["p", "div", "li"].includes(node.tagName) ? "\n" : "");
}

type Status = "full" | "preview" | "unavailable";
type Page = { status: Status; title: string | null; text: string | null; reason: string | null };
function unavailable(reason: string): Page {
  return { status: "unavailable", title: null, text: null, reason };
}

function parseNote(html: string, page: URL, expectedId: string): Page {
  const metadata = new Map<string, string>();
  let title = "", browserTitle = "", body = "", canonical = "", expandable = false;
  const pending: HTML.Node[] = [parse(html)];
  while (pending.length) {
    const node = pending.pop()!;
    if ("tagName" in node) {
      if (hidden(node)) continue;
      const id = attribute(node, "id");
      if (node.tagName === "meta") {
        const key = (attribute(node, "property") || attribute(node, "name")).toLowerCase();
        if (!metadata.has(key)) metadata.set(key, attribute(node, "content").trim());
      } else if (node.tagName === "link" && attribute(node, "rel").toLowerCase() === "canonical") {
        canonical = attribute(node, "href");
      } else if (node.tagName === "title") browserTitle = visibleText(node).trim();
      else if (id === "detail-title") title = visibleText(node).trim();
      else if (id === "detail-desc" || attribute(node, "itemprop") === "articleBody") body = visibleText(node).trim();
      if (["button", "a"].includes(node.tagName) && /^(?:展开(?:全文)?|查看全文|read more|show more)$/i.test(visibleText(node).trim())) expandable = true;
    }
    if ("childNodes" in node) for (let i = node.childNodes.length - 1; i >= 0; i--) pending.push(node.childNodes[i]);
  }
  for (const claim of [canonical, metadata.get("og:url")]) {
    if (!claim) continue;
    try {
      const claimedId = noteId(new URL(claim, page));
      if (claimedId && claimedId !== expectedId) return unavailable("note_id_mismatch");
    } catch { /* The response URL still identifies the requested note. */ }
  }
  const gate = /^(?:log ?in|sign ?in|登录(?:小红书)?|安全验证|访问验证|captcha|verification required|page not found|note (?:not found|unavailable)|笔记不存在|笔记已删除|页面不见了)(?:$|[\s｜|_—–:：-])/i;
  if ([browserTitle, metadata.get("og:title") ?? "", title].some(value => gate.test(value))) return unavailable("access_page");
  const generic = /^(?:小红书|rednote|xiaohongshu)(?:$|[\s｜|_—–-]+(?:你的生活指南|your lifestyle guide|share, connect, love|标记我的生活))/i;
  const ogTitle = metadata.get("og:title") ?? "";
  const heading = (title || ogTitle || (body ? browserTitle : "")).replace(/\s+[-|｜]\s*(?:小红书|rednote).*$/i, "").trim();
  const resultTitle = heading && !generic.test(heading) ? heading.slice(0, 500) : null;
  const summary = metadata.get("og:description") || metadata.get("description") || "";
  if (!body && !resultTitle) return unavailable("no_public_note");
  const caption = body || summary;
  const isComplete = body && !expandable && caption.length <= maxText && !/(?:…|\.\.\.)$/.test(body);
  return {
    status: isComplete ? "full" : "preview",
    title: resultTitle,
    text: caption.slice(0, maxText) || null,
    reason: isComplete ? null : (body ? "partial_caption" : "page_metadata"),
  };
}

async function readHtml(response: Response) {
  if (!response.body) return "";
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0, html = "";
  for (;;) {
    const chunk = await reader.read();
    if (chunk.done) return html + decoder.decode();
    bytes += chunk.value.length;
    if (bytes > maxBytes) {
      await reader.cancel();
      return null;
    }
    html += decoder.decode(chunk.value, { stream: true });
  }
}

export async function getNote(input: string, suppliedText?: string, request: typeof fetch = fetch) {
  const initial = platformUrl(input);
  let current = initial;
  let id = noteId(initial);
  if (!id && !isShort(initial)) throw new Error("Use a link to one note, such as /explore/<note-id> or /discovery/item/<note-id>.");
  const result = (page: Page) => ({
    source_url: initial.href,
    canonical_url: id ? "https://www.xiaohongshu.com/explore/" + id : null,
    note_id: id ?? null,
    ...page,
    supplied_text: suppliedText?.trim() || null,
  });
  const signal = AbortSignal.timeout(15000);
  const visited = new Set<string>();
  try {
    while (visited.size < 6 && !visited.has(current.href)) {
      visited.add(current.href);
      const response = await request(current, {
        redirect: "manual", signal,
        headers: { Accept: "text/html", "User-Agent": "Lexvia-Xiaohongshu-MCP/0.1" },
      });
      if ([301, 302, 303, 307, 308].includes(response.status)) {
        await response.body?.cancel();
        const location = response.headers.get("location");
        if (!location) return result(unavailable("invalid_redirect"));
        try { current = platformUrl(location, current); }
        catch { return result(unavailable("unsupported_redirect")); }
        const nextId = noteId(current);
        if (nextId && id && nextId !== id) return result(unavailable("note_id_mismatch"));
        id = nextId ?? id;
        if (!nextId && !isShort(current)) {
          const gated = /(?:^|\/)(?:login|signin|website-login|captcha|verify)(?:\/|$)/i.test(current.pathname);
          return result(unavailable(gated ? "access_required" : "not_a_note_page"));
        }
        continue;
      }
      if (!response.ok || !id || !noteId(current) || !/^text\/html\b/i.test(response.headers.get("content-type") ?? "")) {
        await response.body?.cancel();
        if (!response.ok) return result(unavailable("http_" + response.status));
        return result(unavailable("no_public_note"));
      }
      const html = await readHtml(response);
      return result(html === null ? unavailable("response_too_large") : parseNote(html, current, id));
    }
    return result(unavailable("redirect_limit"));
  } catch (error) {
    if (signal.aborted) return result(unavailable("timeout"));
    if (error instanceof TypeError || (error instanceof Error && error.name === "AbortError")) return result(unavailable("network_error"));
    throw error;
  }
}
