"""news — a cat-news researcher. Searches worldwide cat news and stores
original, wholesome AI summaries into `news`.

Source: Google News RSS search (keyless). Runs multiple configurable queries
so a single run covers cats, kittens, cat rescue, cat science and more.
For each new story, one LLM call writes an ORIGINAL headline + summary and
judges tone; distressing stories (cruelty, death) are skipped. We always
link out — never rehost article bodies.

Idempotent: skips stories already stored (by external_id) and also dedupes
within the same run by normalised title (casefold + strip punctuation +
strip source suffix). Fail-soft per query AND per story.

Run:  uv run python -m newsroom.news
"""

from __future__ import annotations

import os
import re
from datetime import datetime, timezone
from urllib.parse import quote_plus

import feedparser
import httpx
from pydantic import BaseModel, Field

from . import db
from .clients import MODEL_WRITER, flush, structured_call

# --- configuration -------------------------------------------------------

_QUERIES_DEFAULT = (
    "cats,kittens,cat rescue,cat adoption,cat science,cat health,cat cafe"
)
NEWS_QUERIES: list[str] = [
    q.strip()
    for q in os.environ.get("NEWS_QUERIES", _QUERIES_DEFAULT).split(",")
    if q.strip()
]

NEWS_LIMIT_PER_QUERY: int = int(os.environ.get("NEWS_LIMIT_PER_QUERY", "10"))

# Hard cap on LLM calls per run (~30 keeps cost predictable).
NEWS_RUN_CAP: int = 30

SYSTEM = (
    "You are the editor of a feel-good cat website's news desk. Given one cat-related "
    "news story (its headline and snippet), write an ORIGINAL short brief — never copy "
    "the source wording. headline: your own, <= 12 words. summary_md: 2-3 original "
    "sentences in a warm, factual tone. Also judge the story: family_friendly is false "
    "if it is unsuitable for a general audience; distressing is true if it centres on "
    "cruelty, abuse, injury, death or other upsetting content. Be honest about tone."
)

# Punctuation strip pattern for title normalisation.
_PUNCT_RE = re.compile(r"[^\w\s]")
# Source-suffix pattern: "- BBC News", "| The Guardian", etc.
_SOURCE_SUFFIX_RE = re.compile(r"\s*[-|–]\s*[A-Z][^-|–]*$")


# --- helpers -------------------------------------------------------------

class NewsBrief(BaseModel):
    headline: str = Field(description="original headline, <= 12 words")
    summary_md: str = Field(description="2-3 original sentences, warm and factual")
    family_friendly: bool
    distressing: bool = Field(
        description="true for cruelty/abuse/injury/death/upsetting"
    )


def _rss_url(query: str) -> str:
    return (
        f"https://news.google.com/rss/search"
        f"?q={quote_plus(query)}&hl=en-US&gl=US&ceid=US:en"
    )


def _existing_ids() -> set[str]:
    return {r["external_id"] for r in db.select("news", "external_id")}


def _published_at(entry) -> str | None:
    t = entry.get("published_parsed")
    return datetime(*t[:6], tzinfo=timezone.utc).isoformat() if t else None


def _normalise_title(title: str) -> str:
    """Casefold, strip source suffix, strip punctuation, collapse whitespace."""
    t = _SOURCE_SUFFIX_RE.sub("", title)
    t = _PUNCT_RE.sub("", t)
    return " ".join(t.casefold().split())


# --- main ----------------------------------------------------------------

def main() -> None:
    seen_ids = _existing_ids()
    seen_titles: set[str] = set()  # within-run title dedup

    stored = skipped_dupe = skipped_tone = failed = 0
    total_processed = 0  # counts LLM calls; enforces NEWS_RUN_CAP

    for query in NEWS_QUERIES:
        if total_processed >= NEWS_RUN_CAP:
            break
        try:
            rss = httpx.get(
                _rss_url(query), timeout=20, follow_redirects=True
            ).raise_for_status()
            feed = feedparser.parse(rss.content)
        except Exception as exc:
            print(f"  ! fetch failed for '{query}': {exc}")
            failed += 1
            continue

        for entry in feed.entries[:NEWS_LIMIT_PER_QUERY]:
            if total_processed >= NEWS_RUN_CAP:
                break

            ext_id = entry.get("id") or entry.get("link")
            if not ext_id:
                continue

            # Dedup by persistent external_id
            if ext_id in seen_ids:
                skipped_dupe += 1
                continue

            # Dedup by normalised title (same story via different queries)
            norm = _normalise_title(entry.title)
            if norm in seen_titles:
                skipped_dupe += 1
                continue

            try:
                brief = structured_call(
                    model=MODEL_WRITER,
                    system=SYSTEM,
                    user_content=(
                        f"Headline: {entry.title}\n\n"
                        f"Snippet: {entry.get('summary', '')}"
                    ),
                    schema=NewsBrief,
                    name="news-summarize",
                    temperature=0.4,
                )
                total_processed += 1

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
                seen_ids.add(ext_id)
                seen_titles.add(norm)
                stored += 1
                print(f"  stored: {brief.headline}")

            except Exception as exc:  # one bad story must not abort the run
                print(f"  ! failed: {exc}")
                failed += 1
                total_processed += 1

    print(
        f"news: stored {stored}, skipped {skipped_dupe} dupes, "
        f"{skipped_tone} on tone, {failed} errors"
    )
    flush()


if __name__ == "__main__":
    main()
