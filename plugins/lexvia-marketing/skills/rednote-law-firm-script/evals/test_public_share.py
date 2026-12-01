"""Offline checks for matching a shared note to the video on its public mobile page."""

import sys
import unittest
from pathlib import Path
from urllib.request import Request

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from resolve_share_video import MOBILE_AGENT, NoteRedirects, note_id, public_video


NOTE_ID = "0123456789abcdef01234567"
NOTE = f"https://www.rednote.com/discovery/item/{NOTE_ID}"
VIDEO = "https://sns-v14.rednotecdn.com/stream/clip.mp4?quality=hd&part=1"


def page(note=NOTE, media=VIDEO, kind="video"):
    return f"""<html><head>
    <meta property="og:type" content="{kind}">
    <meta property="og:url" content="{note}">
    <meta name="og:video" content="{media.replace('&', '&amp;')}">
    </head></html>"""


class PublicShareTests(unittest.TestCase):
    def test_mobile_player_has_media_even_when_desktop_has_only_login(self):
        with self.assertRaises(ValueError):
            public_video(page(note="https://www.rednote.com/login", kind="website"), NOTE_ID)
        self.assertEqual(public_video(page(), NOTE_ID), VIDEO)

    def test_short_link_redirect_keeps_note_id_and_query(self):
        for host in ("xhslink.com", "xhslink.cn"):
            with self.subTest(host=host):
                link = f"https://{host}/o/abc123"
                redirects = NoteRedirects(note_id(link))
                request = Request(link, headers={"User-Agent": MOBILE_AGENT})
                target = NOTE + "?example=one%2Btwo"
                result = redirects.redirect_request(request, None, 302, "", {}, target)
                self.assertEqual((result.full_url, redirects.expected_id), (target, NOTE_ID))

    def test_different_note_or_external_media_is_rejected(self):
        for html in (page(note=NOTE.replace(NOTE_ID, "0" * 24)),
                     page(media="https://rednotecdn.com.example.org/clip.mp4")):
            with self.subTest(html=html), self.assertRaises(ValueError):
                public_video(html, NOTE_ID)


if __name__ == "__main__":
    unittest.main()
