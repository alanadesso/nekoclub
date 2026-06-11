# 20260611-181201 — License-verified images + official embeds across the content libs

- **Branch:** main
- **Since commit:** b990ef0 feat(mobile): responsive pass + PWA shell
- **Generated:** 20260611-181201 UTC by /documentation-md-writer

## What changed

Tracks B/C of the polish wave — every asset was verified before inclusion (Wikimedia
Commons API license check: PD/CC0/CC BY/CC BY-SA only, plus HTTP-200 check on each URL;
YouTube ids verified via the keyless oEmbed endpoint to official channels, recorded in
a per-id comment). Entries with no clean free/official source were left text-only on
purpose (fail-soft).

- **breeds.ts**: 39 more breeds got Commons photos → **63/65 populated** (Ojos Azules
  and one other had no plausibly-matching free photo and keep the emoji fallback).
- **catArt.ts** +4 (Vuillard, Christopher Smart, Colette, T.S. Eliot portraits/works);
  **meaningsOfCat.ts** +2 (caterwaul, copycat); **foods.ts** +1 (alcohol);
  **plants.ts** +5 (tiger lily, philodendron, Christmas cactus, tobacco, parlor palm);
  **brands.ts** +1 (PetSmart wordmark).
- **famousCats.ts**: Choupette + CC (Copy Cat) Commons photos; Hamilton the Hipster Cat
  (creator's channel) + Snoopybabe (FRANCE 24) official videos. New optional `youtubeId`
  field for internet-era cats without a free photo.
- **catScreen.ts**: 4 more official trailers (Cats Don't Dance, Garfield 2004, Stuart
  Little — Rotten Tomatoes Classic Trailers, licensed; Felix the Cat — Feline Follies,
  the film itself is PD 1919) → 29/32 titles embedded. The Aristocats, That Darn Cat!
  and Cat's Eye stay text-only (no official upload of the right work).
- **catMusic.ts**: completed earlier in the wave — all 23 tracks now carry oEmbed-verified
  official video ids (20 of the old watch URLs were dead and were replaced).
- **New `LiteEmbed` component**: click-to-load official YouTube embed (no third-party
  script/iframe until the user taps — privacy + performance). `/culture/screen`,
  `/culture/music`, `/culture/famous` render it for entries with a `youtubeId`.

## Files touched

```
web/src/components/LiteEmbed.tsx               | new
web/src/app/culture/{famous,music,screen}/page.tsx
web/src/lib/{breeds,catArt,catMusic,catScreen,famousCats,meaningsOfCat,foods,plants,brands}.ts
```

## Docs updated

- `CLAUDE.md`: LiteEmbed in the component list; new "official-embed data convention"
  bullet (oEmbed-verified official channels only, comment per id, text-only fallback).
