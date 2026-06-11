# 20260611-121200 — fix: searchIndex vs new Breed type (parallel-wave integration)

- **Branch:** main
- **Since commit:** 00f1a19 Merge pull request #16 (wave3-nav-search-eggs)
- **Generated:** 20260611-121200 UTC by /documentation-md-writer

## What changed

Waves 3.1 and 3.2 ran in parallel: 3.2's `web/src/lib/searchIndex.ts` was written against the
old `Breed` type (`blurb` field), while 3.1 redefined it (`description`, `slug`, `aka`,
`temperament[]`). Each PR was green against the main it branched from; the combination broke
`pnpm build` on main (TS: Property 'blurb' does not exist on type 'Breed') and the Vercel
deploy.

Fix in `breedsEntries()`:
- keywords: `b.blurb` → `b.aka` + spread `b.temperament` (real keyword material).
- href upgraded: `/breeds#anchor` → `/breeds/${b.slug}` (the detail pages 3.1 shipped).

Verified locally: `pnpm build` green; full merged suite **38/38 passing** (was 17 — waves added
about/breeds/archive/search/feed/litterbox coverage).

## Files touched

```
web/src/lib/searchIndex.ts | 4 ++--
```

## Docs updated

None — single-line integration fix.
