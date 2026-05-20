"""scout — fetch cat content into `items`.

Sources (one per type, per CLAUDE.md):
  - TheCatAPI images (keyless)
  - one YouTube channel: RSS -> oEmbed iframe for embed_html

Fail-soft: each source is wrapped so one bad feed never aborts the run.
Idempotent: upsert on (source, external_id), so re-running adds no duplicates.

Run:  uv run python -m newsroom.scout
"""

from __future__ import annotations

import os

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


def main() -> None:
    for label, fn in (("images", scout_images), ("videos", scout_videos)):
        try:
            n = fn()
            print(f"scout: {label} -> upserted {n} item(s)")
        except Exception as exc:  # fail soft per source
            print(f"scout: {label} FAILED: {exc}")
    flush()


if __name__ == "__main__":
    main()
