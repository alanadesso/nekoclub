# Next steps

The owner's idea backlog has been distilled into an approved **post-PoC roadmap**, delivered as
**two PRs** (the breaking Next.js 16 upgrade is isolated; everything else is bundled and tested
end-to-end on a Vercel branch preview before merge).

## Roadmap

- **Prep** — reconcile `feat/posts-hero-images` → `main` (hero photos, cat cursor + logo/favicon,
  legend reference links, RLS scaffold). Shared base for both PRs.
- **PR A — Next.js 16 upgrade** (isolated breaking change; verified with ralph-loop across every
  route; goes first so PR B is built natively on 16).
- **PR B — everything else** on one branch, validated on a Vercel branch preview:
  1. Supabase **RLS** — apply + verify (`supabase/rls.sql`); manual steps recorded in `steps.md`.
  2. **Vercel deploy** — private first (deployment protection), public after RLS verified.
  3. **Daily-refresh** GitHub Actions workflow — **scaffold only, not activated** (manual
     `workflow_dispatch`; `schedule:` cron committed but commented out).
  4. **TikTok embeds** in `scout` via keyless oEmbed (Pinterest deferred).
  5. Web polish — Wikimedia legend images, photo/video feed split, randomized quiz.

Decisions: Vercel host, private-first visibility, GitHub Actions scheduler, no new API keys.
Every branch ships as a PR (never pushed straight to `main`); each PR updates CLAUDE.md /
PROJECT.md / README.md as it lands.
