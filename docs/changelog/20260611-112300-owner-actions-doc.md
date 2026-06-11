# 20260611-112300 — docs/owner-actions.md: human-action tracker for the wave automation

- **Branch:** main
- **Since commit:** 48a2b7c chore(ci): bump actions to Node 24-ready majors, node 20 -> 22
- **Generated:** 20260611-112300 UTC by /documentation-md-writer

## What changed

Owner directed: run all remaining professionalization waves (2–5) to completion via cloud
agents, and track every required human action in a committed md file. This commit adds
`docs/owner-actions.md` — the single list of actions only the owner can do (GH Actions
secrets for the refresh cron, Vercel Analytics enable, social signups, Skimlinks ID, Amazon
Associates tag, Search Console verification, Supabase env cleanup), each with exact steps.
GitHub re-auth for cloud agents is recorded as done (2026-06-11).

Context (no repo change): five one-time cloud triggers were scheduled for today —
Wave 2 (11:30 UTC: /about, news multi-query upgrade, Commons images), Wave 3.1 (14:30:
breeds A–Z encyclopedia + /archive), Wave 3.2 (17:30: grouped nav + ⌘K search + litter box
history), Wave 4 (20:00: footer trust + analytics + affiliate plumbing), Wave 5 (22:00:
marketing plan + owner-actions reconciliation). Each opens a PR, waits for CI, merges on
green, and updates docs/owner-actions.md.

## Files touched

```
docs/owner-actions.md | new
```

## Docs updated

- New `docs/owner-actions.md` (see above). README/CLAUDE.md untouched — wave agents update
  them as their features land.
