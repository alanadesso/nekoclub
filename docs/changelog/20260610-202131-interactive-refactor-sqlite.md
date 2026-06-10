# 20260610-202131 — Interactive refactor + Supabase→SQLite migration (docs, seed db, refresh workflow)

- **Branch:** feat/interactive-refactor-sqlite
- **Since commit:** c4f47f9 feat(monetise+seo): gear shelf, 22 products, JSON-LD, OG copy, share buttons
- **Generated:** 20260610-202131 UTC by /documentation-md-writer

## What changed

This commit closes out the interactive-refactor branch (5 prior commits on it) with the seeded
database, the SQLite-aware refresh workflow, and the documentation catch-up.

- **Seeded database** (`web/data/nekoclub.db`): 68 items (60 TheCatAPI photos, 5 YouTube,
  1 each TikTok/Instagram/Pinterest), **68/68 judge scores**, 1 Japan article, 6 news briefs.
  Seeding note: AI Hub's default `gpt-oss-120b-sovereign` upstream was 502-down, so judge/japan/
  news ran with `AIHUB_MODEL=gpt-4.1-mini`. Reddit/Giphy rows are 0 pending owner credentials
  (both sources skip gracefully).
- **`.github/workflows/refresh.yml`**: rewritten for the SQLite world — `SUPABASE_*` secrets
  dropped; new Reddit/Giphy/YouTube-multi secrets documented; new final step commits the
  refreshed `web/data/nekoclub.db` back to the branch (that push triggers the Vercel rebuild);
  `permissions: contents: write` added. Still scaffold-only (`workflow_dispatch`, cron
  commented).
- Branch context (prior commits, for the record): Supabase fully removed → committed SQLite
  (`db/schema.sql`, `agents/newsroom/db.py`, `web/src/lib/db.ts`, static feed pages); scout
  gained Reddit (OAuth w/ keyless-blocked fallback), Giphy, multi-YouTube, 3×TheCatAPI +
  author/permalink/width/height columns; dither design replaced by the sticker×maximalist
  magenta/lime/navy system (Bricolage Grotesque, masonry wall, credits, GifCard,
  KineticDivider, Reveal); 13-egg system + /litterbox + SFX + Cat/Sleepy modes + CursorFx +
  Mascot + StickerBoard physics; /gear (22 products) + RelatedGear + JSON-LD/OG/ShareButton
  pass.

## Files touched

```
.github/workflows/refresh.yml |  62 ++++++++++++-------
CLAUDE.md                     | many sections (see below)
PROJECT.md                    |   3 +-
README.md                     | rewritten
next_steps.md                 |  25 +++++++-
web/data/nekoclub.db          | Bin 53248 -> 77824 bytes (seeded)
```

## Docs updated

- **README.md** — rewritten for the SQLite world: surfaces table (photo wall, games, gear,
  eggs), quickstart without Supabase, env-var table (SUPABASE_* removed; REDDIT_*/GIPHY_*/
  NEXT_PUBLIC_SITE_URL added), new "Database (SQLite, committed)" section, RLS section deleted,
  refresh-workflow + repo-structure sections updated.
- **CLAUDE.md** — "Supabase is GONE" status; architecture/tech-stack/data-contract sections now
  describe the SQLite contract and build-time reads; scout source list updated (Reddit OAuth
  fallback, Giphy, multi-YT); web conventions describe the sticker design system, interactive-
  layer rules, localStorage policy, SEO/share patterns; scope-discipline list updated; new
  "Interactive refactor + SQLite migration (June 2026)" inventory; Definition of done updated;
  AI Hub model-fallback gotcha recorded.
- **PROJECT.md** — post-PoC delta notes the Supabase retirement (spec's "Supabase" = the
  SQLite contract now) and the interactive refactor.
- **next_steps.md** — header fact fixed; new "Done (June 2026)" section + Owner TODOs
  (delete Vercel SUPABASE vars, create Reddit script app, optional GIPHY key, re-check the
  default AI Hub model).
