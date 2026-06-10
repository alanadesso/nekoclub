"""japan — recreate ONE Japanese cat post as an original English article.

Two Sonnet calls (both traced):
  1. translate the latest JP post to English  -> raw material, never stored
  2. rewrite into an ORIGINAL English post that cites + links source_url

We never store or publish a verbatim translation. The recreated post is what
lands in `articles`. Idempotent: slug is derived from the source post id.

Run:  uv run python -m newsroom.japan
"""

from __future__ import annotations

import os
import re

import feedparser
import httpx
from pydantic import BaseModel, Field

from . import db
from .clients import MODEL_WRITER, flush, structured_call, text_call

JAPAN_RSS_URL = os.environ.get("JAPAN_RSS_URL", "https://neko-darake.blog.jp/index.rdf")

TRANSLATE_SYSTEM = (
    "Translate the following Japanese cat blog post into natural English. "
    "Output only the translation — no notes."
)
REWRITE_SYSTEM = (
    "You write a playful English-language cat blog. Using the provided English "
    "translation only as raw material, write an ORIGINAL short post (a brief summary "
    "plus a little of your own commentary). Do NOT reproduce the source text "
    "verbatim or sentence-by-sentence. body_md is Markdown and MUST end with a line "
    "crediting and linking the original: '[Read the original post →](SOURCE_URL)'. "
    "title is your own catchy English title."
)


class ArticleDraft(BaseModel):
    title: str = Field(description="original catchy English title")
    body_md: str = Field(
        description="original English Markdown; ends with a link to the source"
    )


def _strip_html(text: str) -> str:
    return re.sub(r"<[^>]+>", " ", text or "").strip()


def _latest_post() -> tuple[str, str, str]:
    """Return (title, body_text, source_url) of the most recent entry."""
    # Fetch via httpx (proper TLS certs); feedparser's own urllib fetch fails SSL here.
    rss = httpx.get(JAPAN_RSS_URL, timeout=20, follow_redirects=True).raise_for_status()
    feed = feedparser.parse(rss.content)
    if not feed.entries:
        raise RuntimeError(f"No entries in feed: {JAPAN_RSS_URL}")
    entry = feed.entries[0]
    if entry.get("content"):
        body = entry["content"][0]["value"]
    else:
        body = entry.get("summary", "")
    return entry.title, _strip_html(body), entry.link


def _slug(source_url: str) -> str:
    m = re.search(r"(\d{4,})", source_url)
    return f"jp-{m.group(1)}" if m else "jp-" + re.sub(r"\W+", "-", source_url)[-40:]


def main() -> None:
    jp_title, jp_body, source_url = _latest_post()
    print(f"japan: recreating '{jp_title}' <- {source_url}")

    english_raw = text_call(
        model=MODEL_WRITER,
        system=TRANSLATE_SYSTEM,
        user_content=f"Title: {jp_title}\n\n{jp_body}",
        name="japan-translate",
    )

    draft = structured_call(
        model=MODEL_WRITER,
        system=REWRITE_SYSTEM.replace("SOURCE_URL", source_url),
        user_content=f"Source URL: {source_url}\n\nEnglish translation (raw material):\n{english_raw}",
        schema=ArticleDraft,
        name="japan-rewrite",
        temperature=0.7,
        max_tokens=1500,
    )

    db.upsert(
        "articles",
        [
            {
                "slug": _slug(source_url),
                "title": draft.title,
                "body_md": draft.body_md,
                "source_url": source_url,
            }
        ],
        ("slug",),
    )
    print(f"japan: stored article '{draft.title}' (slug {_slug(source_url)})")
    flush()


if __name__ == "__main__":
    main()
