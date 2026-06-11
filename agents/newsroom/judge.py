"""judge — score un-scored `items` with Claude Haiku into `item_scores`.

One Haiku call per item, forced through a tool so the reply is a typed `Score`.
Every call is traced via clients.structured_call.

Run:  uv run python -m newsroom.judge   (after scout)
"""

from __future__ import annotations

from pydantic import BaseModel, Field

from . import db
from .clients import MODEL_SCORING, flush, structured_call

SYSTEM = (
    "You are a playful but careful curator for a family-friendly cat website. "
    "Given one piece of cat content, score it. "
    "ai_title: a catchy title of at most 8 words. "
    "ai_blurb: one original sentence (max 200 chars) in your OWN words — never copy the source title. "
    "viral_potential: 0-100, how likely cat-lovers are to share it. "
    "family_friendly and safe: false if anything is unsuitable for a general/family audience."
)


class Score(BaseModel):
    viral_potential: int = Field(ge=0, le=100, description="0-100 shareability")
    family_friendly: bool
    ai_title: str = Field(description="catchy, <= 8 words")
    ai_blurb: str = Field(max_length=200, description="original sentence, <= 200 chars")
    safe: bool


def _unscored() -> list[dict]:
    scored = {r["item_id"] for r in db.select("item_scores", "item_id")}
    items = db.select("items")
    return [it for it in items if it["id"] not in scored]


def _describe(item: dict) -> str:
    return (
        f"Source: {item['source']}\n"
        f"Media type: {item['media_type']}\n"
        f"Title: {item['title']}\n"
        f"URL: {item['url']}"
    )


def main() -> None:
    items = _unscored()
    print(f"judge: {len(items)} un-scored item(s)")
    for item in items:
        try:
            score = structured_call(
                model=MODEL_SCORING,
                system=SYSTEM,
                user_content=_describe(item),
                schema=Score,
                name="judge-score",
            )
            # SQLite has no bool type — db.upsert stores booleans as 0/1.
            db.upsert(
                "item_scores",
                [{"item_id": item["id"], **score.model_dump()}],
                ("item_id",),
            )
            print(f"  scored #{item['id']} ({score.viral_potential}) {score.ai_title}")
        except Exception as exc:  # one bad item must not abort the run
            print(f"  ! failed #{item['id']}: {exc}")
    flush()


if __name__ == "__main__":
    main()
