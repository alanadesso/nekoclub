"""news — a cat-news researcher. Searches worldwide cat news and stores
original, wholesome AI summaries into `news`.

Source: Google News RSS search (keyless). For each new story, one LLM call
writes an ORIGINAL headline + summary and judges tone; distressing stories
(cruelty, death) are skipped. We always link out — never rehost article bodies.

Idempotent: skips stories already stored (by external_id). Fail-soft per story.

Run:  uv run python -m newsroom.news
"""

from __future__ import annotations

import os
from datetime import datetime, timezone

import feedparser
import httpx
from pydantic import BaseModel, Field

from . import db
from .clients import MODEL_WRITER, flush, structured_call

NEWS_RSS_URL = os.environ.get(
    "NEWS_RSS_URL",
    "https://news.google.com/rss/search?q=cats&hl=en-US&gl=US&ceid=US:en",
)
NEWS_LIMIT = 12

SYSTEM = (
    "You are the editor of a feel-good cat website's news desk. Given one cat-related "
    "news story (its headline and snippet), write an ORIGINAL short brief — never copy "
    "the source wording. headline: your own, <= 12 words. summary_md: 2-3 original "
    "sentences in a warm, factual tone. Also judge the story: family_friendly is false "
    "if it is unsuitable for a general audience; distressing is true if it centres on "
    "cruelty, abuse, injury, death or other upsetting content. Be honest about tone."
)


class NewsBrief(BaseModel):
    headline: str = Field(description="original headline, <= 12 words")
    summary_md: str = Field(description="2-3 original sentences, warm and factual")
    family_friendly: bool
    distressing: bool = Field(
        description="true for cruelty/abuse/injury/death/upsetting"
    )


def _existing_ids() -> set[str]:
    return {r["external_id"] for r in db.select("news", "external_id")}


def _published_at(entry) -> str | None:
    t = entry.get("published_parsed")
    return datetime(*t[:6], tzinfo=timezone.utc).isoformat() if t else None


def main() -> None:
    rss = httpx.get(NEWS_RSS_URL, timeout=20, follow_redirects=True).raise_for_status()
    feed = feedparser.parse(rss.content)
    seen = _existing_ids()

    stored = skipped_dupe = skipped_tone = failed = 0
    for entry in feed.entries[:NEWS_LIMIT]:
        ext_id = entry.get("id") or entry.get("link")
        if not ext_id or ext_id in seen:
            skipped_dupe += 1
            continue
        try:
            brief = structured_call(
                model=MODEL_WRITER,
                system=SYSTEM,
                user_content=f"Headline: {entry.title}\n\nSnippet: {entry.get('summary', '')}",
                schema=NewsBrief,
                name="news-summarize",
                temperature=0.4,
            )
            if not brief.family_friendly or brief.distressing:
                print(f"  skipped (tone): {entry.title[:70]}")
                skipped_tone += 1
                continue
            db.upsert(
                "news",
                [
                    {
                        "external_id": ext_id,
                        "headline": brief.headline,
                        "summary_md": brief.summary_md,
                        "source_name": (entry.get("source") or {}).get("title"),
                        "source_url": entry.link,
                        "published_at": _published_at(entry),
                    }
                ],
                ("external_id",),
            )
            stored += 1
            print(f"  stored: {brief.headline}")
        except Exception as exc:  # one bad story must not abort the run
            print(f"  ! failed: {exc}")
            failed += 1

    print(
        f"news: stored {stored}, skipped {skipped_dupe} dupes, {skipped_tone} on tone, {failed} errors"
    )
    flush()


if __name__ == "__main__":
    main()
