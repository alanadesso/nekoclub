# Design — Three new cat tool tabs (Age Calculator, Food Checker, Body Language)

Date: 2026-05-21
Status: approved for spec review

## Goal

Add three new **client/static, no-DB** tabs to the NekoClub web app, following the
existing tool-tab pattern (`/breeds`, `/quiz`, `/legends`, `/sounds`). They serve the
owner's north-star (SEO/GEO reach + affiliate + engagement) with high-intent,
evergreen cat topics. All copy is **original wording**. Imagery comes from
**TheCatAPI** (keyless — already our `scout` image source).

Out of scope: no schema change, no agents change, no DB, no auth — these are pure
front-end additions. Respects CLAUDE.md scope discipline (more client/static tabs are
the established post-PoC pattern).

## Shared building block — `lib/catImages.ts`

A small **fail-soft** helper used by all three pages:

```ts
export async function getCatImages(count = 1): Promise<string[]>
```

- Server-side `fetch` of `https://api.thecatapi.com/v1/images/search?limit=${count}`
  (keyless). `next: { revalidate: 86400 }` so images are cached a day, not refetched
  per request.
- Returns an array of image URLs; on **any** error (network, non-200, bad shape)
  returns `[]`. A dead API must never break a page (CLAUDE.md "fail soft everywhere").
- Pages render images only when the array is non-empty; otherwise they degrade to a
  text-only layout. `next.config.ts` already allows any https image host
  (`remotePatterns: **`, `unoptimized`).

Each page is a Server Component that calls `getCatImages(...)` and passes URLs down to
its client component(s). JSON-LD is rendered with the existing pattern: a
`<script type="application/ld+json">` text child, `JSON.stringify(...).replace(/</g, "\\u003c")`.

## Feature 1 — Cat Age Calculator (`/cat-years`)

**Purpose / SEO:** target "cat years to human years" (high evergreen volume); shareable.

- `lib/catAge.ts`
  - `humanAge(catYears: number): number` using the standard feline formula:
    year 1 → 15, year 2 → 24, each additional year → +4. Accepts fractional years.
  - `lifeStage(catYears): { stage, label, note }` bands (original wording):
    Kitten (0–0.5), Junior (0.5–2), Adult (3–6), Mature (7–10), Senior (11–14),
    Geriatric (15+). Names/ranges follow common feline life-stage guidance.
  - Exported `LIFE_STAGES` array for display/JSON-LD.
- `CatAgeCalculator.tsx` (client): number input (cat age in years, step 0.5, min 0,
  max 30) → shows human-equivalent age, life-stage label + note, and a TheCatAPI photo
  passed in as prop. Pure function calls; no effects, no storage.
- `app/cat-years/page.tsx` (server): metadata, FAQ JSON-LD ("How old is my cat in human
  years?"), fetch 1 cat image, render heading + `CatAgeCalculator`. The client
  component renders an `AffiliateCard` (senior-cat product) only when the computed life
  stage is Mature, Senior, or Geriatric.

## Feature 2 — Can Cats Eat This? (`/can-cats-eat`)

**Purpose / SEO/GEO:** target "can cats eat X" (huge evergreen demand + AI citations).

- `lib/foods.ts`
  - `type Safety = "safe" | "caution" | "toxic"`
  - `type Food = { name: string; slug: string; safety: Safety; note: string; emoji: string }`
  - `FOODS: Food[]` — ~30 common foods (chocolate, onion, garlic, tuna, salmon, milk,
    cheese, egg, chicken, plain rice, grapes, raisins, bread, banana, apple, carrot,
    pumpkin, catnip, dog food, raw fish, caffeine, alcohol, xylitol, etc.). `note` is
    **original**, one or two sentences. A `SAFETY_META` map → badge colour + label.
- `FoodChecker.tsx` (client): controlled search box filters `FOODS` by name (case-
  insensitive substring); renders matching cards with a colour-coded safety badge +
  note. Empty query shows all, grouped/sorted toxic-first or alphabetical. Includes a
  prominent **"General info, not veterinary advice — ask your vet"** disclaimer.
- `app/can-cats-eat/page.tsx` (server): metadata, FAQ JSON-LD generated from a few
  representative foods, optional TheCatAPI hero image, `FoodChecker`, and an
  `AffiliateCard` (vet-approved treats/food).

## Feature 3 — Cat Body Language Decoder (`/body-language`)

**Purpose / GEO:** reference content ideal for AI citations + engagement.

- `lib/bodyLanguage.ts`
  - `type Signal = { signal: string; meaning: string }` (meaning is **original**).
  - `type SignalGroup = { category: string; emoji: string; signals: Signal[] }`
  - `SIGNAL_GROUPS: SignalGroup[]` — Tail, Ears, Eyes, Posture, Sounds (4–6 signals each).
- `BodyLanguageGuide.tsx` (client): category filter/accordion; each group shows its
  signals; a TheCatAPI photo (from a list passed as prop) decorates section headers.
- `app/body-language/page.tsx` (server): metadata, Article JSON-LD, fetch a few cat
  images, render heading + `BodyLanguageGuide`.

## Shared wiring

- `layout.tsx`: add nav links — `Cat Years` (`/cat-years`), `Can Eat?` (`/can-cats-eat`),
  `Body Talk` (`/body-language`). Nav is already horizontally scrollable.
- `sitemap.ts`: add the three routes to `ROUTES` (weekly changeFrequency).
- Reuse `AffiliateCard`, theme tokens (`border-border`, `bg-surface`, `text-accent`).

## Docs / housekeeping

- Update `CLAUDE.md` (repo structure + "Built beyond the PoC" list + web conventions),
  `PROJECT.md` (post-PoC additions), `README.md` (tab list).
- Tick the relevant `next_to_do.md` items.

## Verification

- `npx tsc --noEmit` passes (the project has no lint script; TS is the gate).
- `pnpm build` succeeds (pages are static / cached-fetch; no env needed at build).
- Manual: each of the three routes renders, the calculator computes, the food search
  filters, the decoder expands — and each page still renders if TheCatAPI returns `[]`.

## Execution

Spec → `writing-plans` → implement with **feature-dev** → **3 ralph-loop iterations**
to refine → commit to **main** along the way.
