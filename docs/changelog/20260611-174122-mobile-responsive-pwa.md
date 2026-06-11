# 20260611-174122 — Mobile/responsive pass + PWA shell (Track A)

- **Branch:** main
- **Since commit:** 041f727 docs(marketing): Wave 5 — marketing plan, Search Console hook, owner-actions wrap-up
- **Generated:** 20260611-174122 UTC by /documentation-md-writer

## What changed

Responsive/mobile hardening across the app shell and the worst-offending components,
plus a minimal PWA install surface, validated by a new mobile e2e project:

- **App shell (`layout.tsx`)**: explicit `Viewport` export with theme-aware browser
  chrome colors (cream `#fbf7f0` light / navy `#0e1433` dark, matching globals.css
  tokens); safe-area-inset padding on the sticky header nav (notched phones);
  `icons.apple` → `/icon-180.png`.
- **PWA**: new `web/src/app/manifest.ts` (name, theme/background colors, standalone
  display) + generated PNG icons (180/192/512) in `web/public/`.
- **NavMenu**: all mobile accordion triggers and item links raised to ≥44px tap
  targets (accessibility minimum).
- **SearchModal**: responsive top padding on small screens; keyboard hint chips
  (↑↓/↵/esc) now gated to fine-pointer devices.
- **CatdleBoard**: QWERTY keyboard sized to fit 320px viewports without overflow.
- **KittenGrowthCalculator**: weight table wrapped in a horizontal scroll container.
- **ArticleCard / NewsCard**: `break-words` so long headlines can't overflow cards.
- **/archive**: responsive grid (1 → 3 → 4 columns); **/breeds/[slug]**: grooming
  section grid stacks on small screens.
- **Tests/CI**: new `web/e2e/mobile.spec.ts` (8 content-agnostic geometry tests:
  overflow, hamburger nav, search, tap targets, table scroll, Catdle keyboard fit) in
  a new `mobile` Playwright project (iPhone 12); `smoke.spec.ts` also runs there.
  Desktop chromium project now ignores the mobile spec (it needs the touch viewport —
  this was a real suite failure caught and fixed pre-commit). CI installs webkit
  alongside chromium. Full suite: **46 passed**.

Track B/C work (Wikimedia Commons images for breeds/content libs + official YouTube
embeds via the new LiteEmbed component) is still in flight and lands as a separate
commit with its own changelog.

## Files touched

```
.github/workflows/ci.yml                       | webkit install
web/playwright.config.ts                       | mobile project + chromium testIgnore
web/e2e/mobile.spec.ts                         | new (8 tests)
web/public/icon-{180,192,512}.png              | new
web/src/app/manifest.ts                        | new
web/src/app/layout.tsx                         | viewport/themeColor/safe-area/apple icon
web/src/components/NavMenu.tsx                 | 44px tap targets
web/src/components/SearchModal.tsx             | mobile padding, hint gating
web/src/components/CatdleBoard.tsx             | 320px keyboard
web/src/components/KittenGrowthCalculator.tsx  | table scroll container
web/src/components/{ArticleCard,NewsCard}.tsx  | break-words
web/src/app/archive/page.tsx                   | responsive grid
web/src/app/breeds/[slug]/page.tsx             | grooming grid
```

## Docs updated

- `README.md`: test-suite line 38 → 46 tests, noted the three Playwright projects.
- `CLAUDE.md`: no changes needed for this slice (commands/structure unchanged); the
  Track B/C changelog will note LiteEmbed + data-population conventions.
