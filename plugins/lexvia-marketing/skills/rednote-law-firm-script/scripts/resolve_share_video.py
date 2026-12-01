#!/usr/bin/env python3
"""Print the public Open Graph video URL of a RedNote share page."""

import argparse
import re
import ssl
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, HTTPSHandler, Request, build_opener


NOTE_HOSTS = {"rednote.com", "www.rednote.com", "xiaohongshu.com", "www.xiaohongshu.com"}
SHORT_HOSTS = {"xhslink.com", "www.xhslink.com", "xhslink.cn", "www.xhslink.cn"}
NOTE_PATH = re.compile(r"/(?:[a-z]{2}(?:-[a-z]{2})?/)?(?:explore|discovery/item)/([0-9a-f]{24})/?", re.I)
SHORT_PATH = re.compile(r"/(?:[a-zA-Z]/)?[a-zA-Z0-9_-]{1,100}/?")
MOBILE_AGENT = ("Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) "
                "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1")


def web_url(url):
    if any(c.isspace() or ord(c) < 32 or c == "\\" for c in url):
        raise ValueError("Invalid URL.")
    try:
        parts = urlsplit(url)
        port = parts.port
    except ValueError:
        raise ValueError("Invalid URL.") from None
    if (parts.scheme not in ("https", "http") or parts.username is not None
            or parts.password is not None or port is not None):
        raise ValueError("Invalid URL.")
    return parts


def note_id(url):
    parts = web_url(url)
    if parts.hostname in SHORT_HOSTS and SHORT_PATH.fullmatch(parts.path):
        return None
    match = NOTE_PATH.fullmatch(parts.path)
    if parts.hostname in NOTE_HOSTS and match:
        return match.group(1).lower()
    raise ValueError("Use a RedNote note URL or an xhslink.com or xhslink.cn share link.")


class NoteRedirects(HTTPRedirectHandler):
    max_redirections = 5

    def __init__(self, expected_id):
        self.expected_id = expected_id

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        next_id = note_id(newurl)
        if self.expected_id and next_id != self.expected_id:
            raise ValueError("The share link redirected away from the requested note.")
        self.expected_id = next_id
        target = web_url(newurl)._replace(scheme="https").geturl()
        return super().redirect_request(req, fp, code, msg, headers, target)


class ShareMetadata(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_head = False
        self.fields = {}

    def handle_starttag(self, tag, attrs):
        if tag == "head":
            self.in_head = True
        if self.in_head and tag == "meta":
            attributes = dict(attrs)
            key = (attributes.get("property") or attributes.get("name") or "").lower()
            self.fields.setdefault(key, attributes.get("content") or "")

    def handle_endtag(self, tag):
        if tag == "head":
            self.in_head = False


def public_video(html, expected_id):
    meta = ShareMetadata()
    meta.feed(html)
    fields = meta.fields
    if (not expected_id or fields.get("og:type", "").split(".")[0].lower() != "video"
            or not fields.get("og:url") or note_id(fields["og:url"]) != expected_id):
        raise ValueError("The page has no public video metadata matching this note.")
    url = fields.get("og:video:secure_url") or fields.get("og:video") or fields.get("og:video:url")
    if not url:
        raise ValueError("The page did not provide a public video URL.")
    parts = web_url(url)
    host = parts.hostname or ""
    if (parts.scheme != "https" or not parts.path.strip("/")
            or not any(host.endswith("." + base) or host == base for base in ("rednotecdn.com", "xhscdn.com"))):
        raise ValueError("The video URL does not identify a supported RedNote media host.")
    return url


def resolve(url):
    redirects = NoteRedirects(note_id(url))
    context = ssl.create_default_context()
    system_ca = Path("/etc/ssl/cert.pem")
    if not context.get_ca_certs() and system_ca.is_file():
        context.load_verify_locations(cafile=str(system_ca))
    opener = build_opener(redirects, HTTPSHandler(context=context))
    target = web_url(url)._replace(scheme="https").geturl()
    request = Request(target, headers={"User-Agent": MOBILE_AGENT, "Accept": "text/html"})
    with opener.open(request, timeout=12) as response:
        if response.headers.get_content_type() != "text/html":
            raise ValueError("The share link did not return an HTML note.")
        html = response.read(2 * 1024 * 1024 + 1)
        if len(html) > 2 * 1024 * 1024:
            raise ValueError("The share page exceeds the supported size.")
        return public_video(html.decode("utf-8", "replace"), redirects.expected_id)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", help="original RedNote URL, including its share parameters")
    args = parser.parse_args()
    try:
        print(resolve(args.url))
    except HTTPError as error:
        parser.exit(1, f"The public share page returned HTTP {error.code}.\n")
    except (OSError, URLError):
        parser.exit(1, "Could not reach the public share page.\n")
    except ValueError as error:
        parser.exit(1, f"{error}\n")


if __name__ == "__main__":
    main()
