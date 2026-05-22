"""scout — fetch cat content into `items`.

Sources (keyless / licensed embeds only):
  - TheCatAPI images (keyless)
  - one YouTube channel: RSS -> oEmbed iframe for embed_html
  - curated TikTok video URLs (env TIKTOK_VIDEO_URLS): oEmbed blockquote

Fail-soft: each source is wrapped so one bad feed never aborts the run.
Idempotent: upsert on (source, external_id), so re-running adds no duplicates.

Run:  uv run python -m newsroom.scout
"""

from __future__ import annotations

import os
import re

import feedparser
import httpx

from .clients import flush, supabase

CAT_API = "https://api.thecatapi.com/v1/images/search?limit=15"
YT_CHANNEL_ID = os.environ.get(
    "YOUTUBE_CHANNEL_ID", "UCRVruzlQF5cqpw9jQgIgNdw"
)  # "I am Maru."
YT_RSS = "https://www.youtube.com/feeds/videos.xml?channel_id={cid}"
YT_OEMBED = "https://www.youtube.com/oembed"
VIDEO_LIMIT = 5

# Curated cat TikTok video URLs (comma-separated). No public RSS exists for a
# TikTok creator, so we oEmbed specific video URLs the owner chooses. Keyless,
# official embed (no scraping). Defaults to one @orange.cat899 video so /videos
# shows a TikTok out of the box (parity with the Instagram/Pinterest defaults).
TIKTOK_OEMBED = "https://www.tiktok.com/oembed"
TIKTOK_URLS = [
    u.strip()
    for u in os.environ.get(
        "TIKTOK_VIDEO_URLS",
        "https://www.tiktok.com/@orange.cat899/video/7467923733890534698",
    ).split(",")
    if u.strip()
]

# Curated cat Instagram post/reel URLs (comma-separated). Instagram's oEmbed API
# needs a Meta access token, so instead we build the official embed blockquote
# ourselves (keyless, no scraping) and let embed.js hydrate it client-side.
# Defaults to one stable @nala_cat post so /videos shows an example out of the box.
INSTAGRAM_URLS = [
    u.strip()
    for u in os.environ.get(
        "INSTAGRAM_POST_URLS", "https://www.instagram.com/p/B1RMyufg6dT/"
    ).split(",")
    if u.strip()
]
_IG_RE = re.compile(r"instagram\.com/(?:[^/]+/)?(p|reel|tv)/([\w-]+)")

# Curated cat Pinterest pin URLs (comma-separated). We build Pinterest's keyless
# "embedPin" widget anchor ourselves; pinit.js hydrates it client-side. Pins are
# images, so they join the photo feed (/). Defaults to one cat pin out of the box.
PINTEREST_URLS = [
    u.strip()
    for u in os.environ.get(
        "PINTEREST_PIN_URLS", "https://www.pinterest.com/pin/838795499329477527/"
    ).split(",")
    if u.strip()
]
_PIN_RE = re.compile(r"pinterest\.[\w.]+/pin/(?:[\w-]*-)?(\d+)")


def _upsert(rows: list[dict]) -> None:
    if rows:
        supabase.table("items").upsert(rows, on_conflict="source,external_id").execute()


def scout_images() -> int:
    """TheCatAPI -> image items."""
    data = httpx.get(CAT_API, timeout=20).raise_for_status().json()
    rows = [
        {
            "source": "thecatapi",
            "external_id": img["id"],
            "title": "Cat photo",
            "url": img["url"],
            "thumbnail": img["url"],
            "media_type": "image",
        }
        for img in data
        if img.get("id") and img.get("url")
    ]
    _upsert(rows)
    return len(rows)


def scout_videos() -> int:
    """One YouTube channel: RSS -> oEmbed iframe."""
    # Fetch via httpx (proper TLS certs); feedparser's own urllib fetch fails SSL here.
    rss = httpx.get(YT_RSS.format(cid=YT_CHANNEL_ID), timeout=20).raise_for_status()
    feed = feedparser.parse(rss.content)
    rows: list[dict] = []
    for entry in feed.entries[:VIDEO_LIMIT]:
        try:
            video_id = entry.get("yt_videoid") or entry.id.rsplit(":", 1)[-1]
            watch_url = entry.link
            oembed = (
                httpx.get(
                    YT_OEMBED,
                    params={"url": watch_url, "format": "json"},
                    timeout=20,
                )
                .raise_for_status()
                .json()
            )
            rows.append(
                {
                    "source": "youtube",
                    "external_id": video_id,
                    "title": entry.title,
                    "url": watch_url,
                    "thumbnail": oembed.get("thumbnail_url"),
                    "media_type": "video",
                    "embed_html": oembed["html"],
                }
            )
        except Exception as exc:  # one bad video must not drop the rest
            print(f"  ! skipped a video: {exc}")
    _upsert(rows)
    return len(rows)


def scout_tiktok() -> int:
    """Curated cat TikTok video URLs -> oEmbed blockquote embeds.

    Set TIKTOK_VIDEO_URLS (comma-separated video URLs) to enable; unset = skip.
    """
    if not TIKTOK_URLS:
        print("  · no TIKTOK_VIDEO_URLS set — skipping TikTok")
        return 0
    rows: list[dict] = []
    for url in TIKTOK_URLS:
        try:
            oembed = (
                httpx.get(TIKTOK_OEMBED, params={"url": url}, timeout=20)
                .raise_for_status()
                .json()
            )
            external_id = str(
                oembed.get("embed_product_id") or url.rstrip("/").rsplit("/", 1)[-1]
            )
            rows.append(
                {
                    "source": "tiktok",
                    "external_id": external_id,
                    "title": oembed.get("title") or "Cat on TikTok",
                    "url": url,
                    "thumbnail": oembed.get("thumbnail_url"),
                    "media_type": "video",
                    "embed_html": oembed["html"],
                }
            )
        except Exception as exc:  # one bad URL must not drop the rest
            print(f"  ! skipped a tiktok: {exc}")
    _upsert(rows)
    return len(rows)


def scout_instagram() -> int:
    """Curated cat Instagram post/reel URLs -> official embed blockquotes.

    Keyless: we build the embed blockquote ourselves (Instagram's oEmbed API needs
    a Meta token); embed.js hydrates it client-side on /videos. Set INSTAGRAM_POST_URLS
    to override the @nala_cat default.
    """
    rows: list[dict] = []
    for url in INSTAGRAM_URLS:
        match = _IG_RE.search(url)
        if not match:
            print(f"  ! skipped an instagram (no post id): {url}")
            continue
        kind, shortcode = match.group(1), match.group(2)
        permalink = f"https://www.instagram.com/{kind}/{shortcode}/"
        embed_html = (
            f'<blockquote class="instagram-media" data-instgrm-permalink="{permalink}" '
            f'data-instgrm-version="14">'
            f'<a href="{permalink}">View this post on Instagram</a></blockquote>'
        )
        rows.append(
            {
                "source": "instagram",
                "external_id": shortcode,
                "title": "Cat on Instagram",
                "url": permalink,
                "thumbnail": None,
                "media_type": "video",
                "embed_html": embed_html,
            }
        )
    _upsert(rows)
    return len(rows)


def scout_pinterest() -> int:
    """Curated cat Pinterest pins -> keyless "embedPin" widget anchors.

    Pins are images, so they're stored as media_type='image' and join the photo
    feed (/). pinit.js hydrates the anchor client-side. Set PINTEREST_PIN_URLS to
    override the default cat pin.
    """
    rows: list[dict] = []
    for url in PINTEREST_URLS:
        match = _PIN_RE.search(url)
        if not match:
            print(f"  ! skipped a pinterest (no pin id): {url}")
            continue
        pin_id = match.group(1)
        permalink = f"https://www.pinterest.com/pin/{pin_id}/"
        embed_html = (
            f'<a data-pin-do="embedPin" data-pin-width="medium" href="{permalink}"></a>'
        )
        rows.append(
            {
                "source": "pinterest",
                "external_id": pin_id,
                "title": "Cat on Pinterest",
                "url": permalink,
                "thumbnail": None,
                "media_type": "image",
                "embed_html": embed_html,
            }
        )
    _upsert(rows)
    return len(rows)


def main() -> None:
    for label, fn in (
        ("images", scout_images),
        ("videos", scout_videos),
        ("tiktok", scout_tiktok),
        ("instagram", scout_instagram),
        ("pinterest", scout_pinterest),
    ):
        try:
            n = fn()
            print(f"scout: {label} -> upserted {n} item(s)")
        except Exception as exc:  # fail soft per source
            print(f"scout: {label} FAILED: {exc}")
    flush()


if __name__ == "__main__":
    main()
