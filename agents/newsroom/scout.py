"""scout — fetch cat content into `items`.

Sources (keyless / licensed embeds only, unless an API key is provided):
  - TheCatAPI images (keyless; called 3x to beat the 10-per-call cap)
  - YouTube channels (env YOUTUBE_CHANNEL_IDS, comma list): RSS -> oEmbed iframe
  - curated TikTok video URLs (env TIKTOK_VIDEO_URLS): oEmbed blockquote
  - curated Instagram post/reel URLs (env INSTAGRAM_POST_URLS): embed blockquote
  - curated Pinterest pin URLs (env PINTEREST_PIN_URLS): embedPin widget
  - Reddit top-of-week image posts (env REDDIT_SUBS; keyless JSON API)
  - Giphy cat GIFs (env GIPHY_API_KEY; skipped when unset)

Fail-soft: each source is wrapped so one bad feed never aborts the run.
Idempotent: upsert on (source, external_id), so re-running adds no duplicates.

Run:  uv run python -m newsroom.scout
"""

from __future__ import annotations

import html
import os
import re

import feedparser
import httpx

from . import db
from .clients import flush

CAT_API = "https://api.thecatapi.com/v1/images/search?limit=10"
CAT_API_CALLS = 3  # keyless caps at 10/call; upsert dedupes overlaps

# YouTube: one or more channels. YOUTUBE_CHANNEL_IDS (comma list) wins;
# falls back to the original single-channel YOUTUBE_CHANNEL_ID.
_YT_DEFAULT = os.environ.get("YOUTUBE_CHANNEL_ID", "UCRVruzlQF5cqpw9jQgIgNdw")  # Maru
YT_CHANNEL_IDS = [
    c.strip()
    for c in os.environ.get("YOUTUBE_CHANNEL_IDS", _YT_DEFAULT).split(",")
    if c.strip()
]
YT_RSS = "https://www.youtube.com/feeds/videos.xml?channel_id={cid}"
YT_OEMBED = "https://www.youtube.com/oembed"
VIDEO_LIMIT = 5  # per channel

# Reddit: top image posts of the week from a few wholesome cat subs. Preferred
# path is the official OAuth API via a free "script" app (REDDIT_CLIENT_ID +
# REDDIT_CLIENT_SECRET, see .env.example); without credentials we try the public
# JSON endpoint once and skip gracefully when Reddit blocks it (it 403s keyless
# access from many networks). The site renders fine with zero reddit rows.
REDDIT_SUBS = [
    s.strip()
    for s in os.environ.get(
        "REDDIT_SUBS",
        "IllegallySmolCats,Catloaf,CatsStandingUp,blackcats,SupermodelCats",
    ).split(",")
    if s.strip()
]
REDDIT_TOP = "https://www.reddit.com/r/{sub}/top.json?t=week&limit=25"
REDDIT_OAUTH_TOP = "https://oauth.reddit.com/r/{sub}/top?t=week&limit=25&raw_json=1"
REDDIT_TOKEN_URL = "https://www.reddit.com/api/v1/access_token"
REDDIT_CLIENT_ID = os.environ.get("REDDIT_CLIENT_ID")
REDDIT_CLIENT_SECRET = os.environ.get("REDDIT_CLIENT_SECRET")
REDDIT_HEADERS = {"User-Agent": "web:nekoclub-scout:1.0 (cat content curation)"}

# Giphy: needs a (free) API key — skipped politely when unset.
GIPHY_API_KEY = os.environ.get("GIPHY_API_KEY")
GIPHY_SEARCH = "https://api.giphy.com/v1/gifs/search"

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
    db.upsert("items", rows, ("source", "external_id"))


def scout_images() -> int:
    """TheCatAPI -> image items (3 keyless calls; upsert dedupes)."""
    rows: list[dict] = []
    for _ in range(CAT_API_CALLS):
        try:
            data = httpx.get(CAT_API, timeout=20).raise_for_status().json()
        except Exception as exc:  # one bad call must not drop the rest
            print(f"  ! a thecatapi call failed: {exc}")
            continue
        rows.extend(
            {
                "source": "thecatapi",
                "external_id": img["id"],
                "title": "Cat photo",
                "url": img["url"],
                "thumbnail": img["url"],
                "media_type": "image",
                "width": img.get("width"),
                "height": img.get("height"),
            }
            for img in data
            if img.get("id") and img.get("url")
        )
    _upsert(rows)
    return len(rows)


def scout_videos() -> int:
    """YouTube channels: RSS -> oEmbed iframe (VIDEO_LIMIT per channel)."""
    rows: list[dict] = []
    for cid in YT_CHANNEL_IDS:
        try:
            # Fetch via httpx (proper TLS certs); feedparser's urllib fetch fails SSL here.
            rss = httpx.get(YT_RSS.format(cid=cid), timeout=20).raise_for_status()
            feed = feedparser.parse(rss.content)
        except Exception as exc:  # one bad channel must not drop the rest
            print(f"  ! skipped channel {cid}: {exc}")
            continue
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
                        "author": oembed.get("author_name"),
                        "permalink": watch_url,
                        "width": oembed.get("width"),
                        "height": oembed.get("height"),
                    }
                )
            except Exception as exc:  # one bad video must not drop the rest
                print(f"  ! skipped a video: {exc}")
    _upsert(rows)
    return len(rows)


def _reddit_token() -> str | None:
    """OAuth app-only token via a free Reddit "script" app; None when unset/failing."""
    if not (REDDIT_CLIENT_ID and REDDIT_CLIENT_SECRET):
        return None
    try:
        resp = httpx.post(
            REDDIT_TOKEN_URL,
            auth=(REDDIT_CLIENT_ID, REDDIT_CLIENT_SECRET),
            data={"grant_type": "client_credentials"},
            headers=REDDIT_HEADERS,
            timeout=20,
        )
        resp.raise_for_status()
        return resp.json().get("access_token")
    except Exception as exc:
        print(f"  ! reddit OAuth failed ({exc}) — falling back to keyless endpoint")
        return None


def scout_reddit() -> int:
    """Top-of-week image posts from wholesome cat subreddits.

    Uses the official OAuth API when REDDIT_CLIENT_ID/SECRET are set; otherwise
    tries the keyless JSON endpoint and skips gracefully if Reddit blocks it.
    """
    token = _reddit_token()
    rows: list[dict] = []
    blocked = 0
    for sub in REDDIT_SUBS:
        try:
            if token:
                url = REDDIT_OAUTH_TOP.format(sub=sub)
                headers = {**REDDIT_HEADERS, "Authorization": f"Bearer {token}"}
            else:
                url = REDDIT_TOP.format(sub=sub)
                headers = REDDIT_HEADERS
            data = (
                httpx.get(url, headers=headers, timeout=20, follow_redirects=True)
                .raise_for_status()
                .json()
            )
            children = data["data"]["children"]
        except httpx.HTTPStatusError as exc:
            if exc.response.status_code in (401, 403, 429) and not token:
                blocked += 1
            else:
                print(f"  ! skipped r/{sub}: {exc}")
            continue
        except Exception as exc:  # one bad sub must not drop the rest
            print(f"  ! skipped r/{sub}: {exc}")
            continue
        for child in children:
            try:
                post = child["data"]
                if (
                    post.get("over_18")
                    or post.get("stickied")
                    or post.get("post_hint") != "image"
                ):
                    continue
                source_img = post["preview"]["images"][0]["source"]
                url = html.unescape(source_img["url"])
                rows.append(
                    {
                        "source": "reddit",
                        "external_id": post["id"],
                        "title": post["title"],
                        "url": url,
                        "thumbnail": url,
                        "media_type": "gif" if ".gif" in url else "image",
                        "author": f"u/{post.get('author')}",
                        "permalink": f"https://www.reddit.com{post['permalink']}",
                        "width": source_img.get("width"),
                        "height": source_img.get("height"),
                    }
                )
            except Exception as exc:  # one bad post must not drop the rest
                print(f"  ! skipped a reddit post: {exc}")
    if blocked:
        print(
            f"  · reddit blocked keyless access for {blocked} sub(s) — set "
            "REDDIT_CLIENT_ID/REDDIT_CLIENT_SECRET (free script app, see .env.example)"
        )
    _upsert(rows)
    return len(rows)


def scout_giphy() -> int:
    """Cat GIFs from Giphy (G-rated search). Needs GIPHY_API_KEY; else skipped."""
    if not GIPHY_API_KEY:
        print("  · no GIPHY_API_KEY set — skipping Giphy")
        return 0
    data = (
        httpx.get(
            GIPHY_SEARCH,
            params={"api_key": GIPHY_API_KEY, "q": "cat", "rating": "g", "limit": 25},
            timeout=20,
        )
        .raise_for_status()
        .json()
    )
    rows: list[dict] = []
    for gif in data.get("data", []):
        try:
            original = gif["images"]["original"]
            user = gif.get("user") or {}
            rows.append(
                {
                    "source": "giphy",
                    "external_id": gif["id"],
                    "title": gif.get("title") or "Cat GIF",
                    "url": original["url"],
                    "thumbnail": gif["images"]["original_still"]["url"],
                    "media_type": "gif",
                    "author": user.get("display_name") or "Giphy",
                    "permalink": gif.get("url"),
                    "width": int(original["width"]),
                    "height": int(original["height"]),
                }
            )
        except Exception as exc:  # one bad gif must not drop the rest
            print(f"  ! skipped a giphy gif: {exc}")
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
                    "author": oembed.get("author_name"),
                    "permalink": url,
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
                "permalink": permalink,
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
                "permalink": permalink,
            }
        )
    _upsert(rows)
    return len(rows)


def main() -> None:
    for label, fn in (
        ("images", scout_images),
        ("videos", scout_videos),
        ("reddit", scout_reddit),
        ("giphy", scout_giphy),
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
