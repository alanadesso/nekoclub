# Cat Tool Tabs Implementation Plan

> **For agentic workers:** Single-pass implementation (user-directed, no ralph loops). Steps use checkbox (`- [ ]`) syntax. Verification gate is `npx tsc --noEmit` + `pnpm build` + manual route check — the `web/` app has no test runner and one will NOT be added (out of scope).

**Goal:** Add three client/static, no-DB tabs — Cat Age Calculator (`/cat-years`), Can Cats Eat This? (`/can-cats-eat`), and Cat Body Language Decoder (`/body-language`) — following the existing tool-tab pattern, with imagery from TheCatAPI.

**Architecture:** Each tab is a Server Component page (metadata + JSON-LD) that fetches images via a shared fail-soft `lib/catImages.ts` helper and passes URLs to a small Client Component for interactivity. Typed data lives in `lib/`. Tailwind + theme tokens only. No DB, no agents, no schema change.

**Tech Stack:** Next.js 15 App Router, TypeScript, Tailwind, TheCatAPI (keyless).

---

### Task 1: Shared TheCatAPI image helper

**Files:**
- Create: `web/src/lib/catImages.ts`

- [ ] **Step 1: Implement the helper**

```ts
// Fail-soft TheCatAPI image fetch (keyless). Returns image URLs; on ANY error
// returns [] so a dead API never breaks a page (CLAUDE.md "fail soft everywhere").
const ENDPOINT = "https://api.thecatapi.com/v1/images/search";

export async function getCatImages(count = 1): Promise<string[]> {
  try {
    const res = await fetch(`${ENDPOINT}?limit=${count}`, {
      next: { revalidate: 86400 }, // cache a day; don't refetch per request
    });
    if (!res.ok) return [];
    const data = (await res.json()) as Array<{ url?: string }>;
    return data.map((d) => d.url).filter((u): u is string => Boolean(u));
  } catch {
    return [];
  }
}
```

- [ ] **Step 2: Typecheck** — Run: `cd web && npx tsc --noEmit` — Expected: PASS.
- [ ] **Step 3: Commit** — `git add web/src/lib/catImages.ts && git commit -m "feat(web): fail-soft TheCatAPI image helper"`

---

### Task 2: Cat Age Calculator — data + logic (`lib/catAge.ts`)

**Files:**
- Create: `web/src/lib/catAge.ts`

- [ ] **Step 1: Implement formula + life stages**

```ts
// Standard feline age mapping: year 1 = 15 human years, year 2 = 24,
// each additional year = +4. Accepts fractional cat years.
export function humanAge(catYears: number): number {
  if (catYears <= 0) return 0;
  if (catYears <= 1) return Math.round(catYears * 15);
  if (catYears <= 2) return Math.round(15 + (catYears - 1) * 9);
  return Math.round(24 + (catYears - 2) * 4);
}

export type Stage = "kitten" | "junior" | "adult" | "mature" | "senior" | "geriatric";

export type LifeStage = { stage: Stage; label: string; maxYears: number; note: string };

// Life-stage bands follow common feline life-stage guidance (original wording).
export const LIFE_STAGES: LifeStage[] = [
  { stage: "kitten",    label: "Kitten",    maxYears: 0.5, note: "Rapid growth and nonstop play — frequent meals and lots of socialising." },
  { stage: "junior",    label: "Junior",    maxYears: 2,   note: "Teenager energy: still maturing, learning the ropes, very active." },
  { stage: "adult",     label: "Adult",     maxYears: 6,   note: "In their prime — settled, healthy, and full of personality." },
  { stage: "mature",    label: "Mature",    maxYears: 10,  note: "The feline middle years; keep an eye on weight and activity." },
  { stage: "senior",    label: "Senior",    maxYears: 14,  note: "Slowing down a little; gentler play and regular vet checks help." },
  { stage: "geriatric", label: "Geriatric", maxYears: Infinity, note: "A grand old cat — warmth, soft beds, and easy access to everything." },
];

export function lifeStage(catYears: number): LifeStage {
  return LIFE_STAGES.find((s) => catYears <= s.maxYears) ?? LIFE_STAGES[LIFE_STAGES.length - 1];
}

// Stages where senior-cat affiliate products are relevant.
export const SENIOR_STAGES: Stage[] = ["mature", "senior", "geriatric"];
```

- [ ] **Step 2: Typecheck** — Run: `cd web && npx tsc --noEmit` — Expected: PASS.
- [ ] **Step 3: Commit** — `git add web/src/lib/catAge.ts && git commit -m "feat(web): cat age formula + life stages"`

---

### Task 3: Cat Age Calculator — client component

**Files:**
- Create: `web/src/components/CatAgeCalculator.tsx`

- [ ] **Step 1: Implement** — `"use client"`. Props: `{ photo?: string }`. Local state `years` (number, default 3). Computes `humanAge(years)` and `lifeStage(years)`. Renders: a number input (`min=0 max=30 step=0.5`), a big result ("≈ N human years"), the stage label + note, the `photo` via `next/image` (only if provided), and an `AffiliateCard` (senior-cat product) only when `SENIOR_STAGES.includes(stage)`. Use theme tokens (`border-border`, `bg-surface`, `text-accent`). AffiliateCard product: `{ title: "Senior Cat Wellness Bundle", blurb: "Joint support, softer kibble, and a cosy orthopaedic bed for older cats.", priceHint: "From $24" }`.
- [ ] **Step 2: Typecheck** — `cd web && npx tsc --noEmit` — Expected: PASS.
- [ ] **Step 3: Commit** — `git commit -am "feat(web): CatAgeCalculator component"`

---

### Task 4: Cat Age Calculator — page (`/cat-years`)

**Files:**
- Create: `web/src/app/cat-years/page.tsx`

- [ ] **Step 1: Implement** — Server Component. `metadata` (title "Cat Age Calculator — cat years to human years", matching description). `getCatImages(1)` → first url. Render heading "Cat Age Calculator 🎂", intro line, `<CatAgeCalculator photo={img} />`. Add FAQ JSON-LD ("How old is my cat in human years?" → answer summarising the formula) via `<script type="application/ld+json">{JSON.stringify(ld).replace(/</g,"\\u003c")}</script>`.
- [ ] **Step 2: Typecheck** — `cd web && npx tsc --noEmit` — Expected: PASS.
- [ ] **Step 3: Commit** — `git add web/src/app/cat-years/page.tsx && git commit -m "feat(web): /cat-years page"`

---

### Task 5: Food checker — data (`lib/foods.ts`)

**Files:**
- Create: `web/src/lib/foods.ts`

- [ ] **Step 1: Implement** — types `Safety = "safe" | "caution" | "toxic"`, `Food = { name; slug; safety; note; emoji }`. `SAFETY_META: Record<Safety, { label: string; badge: string }>` where `badge` is Tailwind classes (e.g. safe → `bg-green-500/15 text-green-700 dark:text-green-300`, caution → amber, toxic → red). `FOODS: Food[]` ≈30 entries with **original** one-sentence notes. Include at minimum: chocolate(toxic), onion(toxic), garlic(toxic), grapes(toxic), raisins(toxic), caffeine/coffee(toxic), alcohol(toxic), xylitol(toxic), raw dough(toxic), macadamia(toxic), cooked chicken(safe), cooked turkey(safe), salmon cooked(safe), tuna(caution), plain rice(safe), plain egg cooked(safe), carrot(safe), pumpkin(safe), banana(caution), apple flesh(caution), blueberry(safe), cucumber(safe), cheese(caution), milk(caution), yogurt(caution), bread(caution), peanut butter(caution), raw fish(caution), raw meat(caution), dog food(caution), catnip(safe), spinach(caution). `slug` is kebab-case of name.
- [ ] **Step 2: Typecheck** — `cd web && npx tsc --noEmit` — Expected: PASS.
- [ ] **Step 3: Commit** — `git add web/src/lib/foods.ts && git commit -m "feat(web): cat food safety data"`

---

### Task 6: Food checker — client component + page

**Files:**
- Create: `web/src/components/FoodChecker.tsx`
- Create: `web/src/app/can-cats-eat/page.tsx`

- [ ] **Step 1: FoodChecker** — `"use client"`. Local `query` state. Filters `FOODS` by case-insensitive substring of `name`; empty query shows all. Sort toxic-first then caution then safe, then alphabetical. Each card: emoji + name + colour-coded badge (`SAFETY_META[f.safety].badge`) + note. Prominent disclaimer banner: "General information, not veterinary advice — when in doubt, call your vet." Search input styled with theme tokens.
- [ ] **Step 2: page** — Server Component. `metadata` (title "Can Cats Eat This? — cat food safety checker"). Optional `getCatImages(1)` hero. Heading "Can Cats Eat This? 🍽️", `<FoodChecker />`, an `AffiliateCard` ({ title: "Vet-Approved Cat Treats", blurb: "Single-ingredient treats and complete foods cats actually love." , priceHint: "From $9" }), and FAQ JSON-LD built from 3 representative foods (e.g. chocolate, tuna, milk).
- [ ] **Step 3: Typecheck** — `cd web && npx tsc --noEmit` — Expected: PASS.
- [ ] **Step 4: Commit** — `git add web/src/components/FoodChecker.tsx web/src/app/can-cats-eat && git commit -m "feat(web): /can-cats-eat food checker"`

---

### Task 7: Body language — data (`lib/bodyLanguage.ts`)

**Files:**
- Create: `web/src/lib/bodyLanguage.ts`

- [ ] **Step 1: Implement** — types `Signal = { signal; meaning }`, `SignalGroup = { category; emoji; signals: Signal[] }`. `SIGNAL_GROUPS: SignalGroup[]` with 5 groups (Tail 🐾, Ears 👂, Eyes 👀, Posture 🧍, Sounds 🔊), 4–6 **original** signal/meaning pairs each (e.g. Tail: "Straight up, tip curled" → "A happy, confident hello"; "Puffed up" → "Startled or threatened — give space"; Eyes: "Slow blink" → "A cat kiss — trust and affection"). 
- [ ] **Step 2: Typecheck** — `cd web && npx tsc --noEmit` — Expected: PASS.
- [ ] **Step 3: Commit** — `git add web/src/lib/bodyLanguage.ts && git commit -m "feat(web): cat body language data"`

---

### Task 8: Body language — client component + page

**Files:**
- Create: `web/src/components/BodyLanguageGuide.tsx`
- Create: `web/src/app/body-language/page.tsx`

- [ ] **Step 1: BodyLanguageGuide** — `"use client"`. Props `{ photos?: string[] }`. Category filter pills (All + each category); selected category state. Renders matching groups; each group header shows its emoji + category + a `photos[i]` image (via `next/image`, only if present). Each signal as a row: bold signal → meaning. Theme tokens.
- [ ] **Step 2: page** — Server Component. `metadata` (title "Cat Body Language Decoder — what your cat is telling you"). `getCatImages(5)`. Heading "Body Language Decoder 🐱", intro, `<BodyLanguageGuide photos={imgs} />`, Article JSON-LD (`@type: "Article"`, headline, description).
- [ ] **Step 3: Typecheck** — `cd web && npx tsc --noEmit` — Expected: PASS.
- [ ] **Step 4: Commit** — `git add web/src/components/BodyLanguageGuide.tsx web/src/app/body-language && git commit -m "feat(web): /body-language decoder"`

---

### Task 9: Wire nav + sitemap

**Files:**
- Modify: `web/src/app/layout.tsx` (navLinks array, ~line 39)
- Modify: `web/src/app/sitemap.ts` (ROUTES array, ~line 4)

- [ ] **Step 1: layout** — add to `navLinks` after `Breeds`: `{ href: "/cat-years", label: "Cat Years" }, { href: "/can-cats-eat", label: "Can Eat?" }, { href: "/body-language", label: "Body Talk" }`.
- [ ] **Step 2: sitemap** — add `"/cat-years", "/can-cats-eat", "/body-language"` to `ROUTES`.
- [ ] **Step 3: Typecheck + build** — `cd web && npx tsc --noEmit && pnpm build` — Expected: PASS, all three routes appear in build output.
- [ ] **Step 4: Commit** — `git commit -am "feat(web): nav + sitemap for new tabs"`

---

### Task 10: Docs + housekeeping

**Files:**
- Modify: `CLAUDE.md` (repo structure list, "Built beyond the PoC" paragraph, web conventions)
- Modify: `PROJECT.md` (post-PoC additions)
- Modify: `README.md` (tab list)
- Modify: `next_to_do.md` (tick off relevant items / note completion)

- [ ] **Step 1:** Update each doc to mention `/cat-years`, `/can-cats-eat`, `/body-language` and `lib/{catAge,foods,bodyLanguage,catImages}` consistently with existing phrasing.
- [ ] **Step 2: Commit** — `git commit -am "docs: record three new cat tool tabs"`

---

## Self-Review

- **Spec coverage:** catImages helper (T1), `/cat-years` (T2–4), `/can-cats-eat` (T5–6), `/body-language` (T7–8), nav+sitemap (T9), docs (T10). All spec sections covered.
- **Placeholders:** none — formula, data lists, and component responsibilities are concrete.
- **Type consistency:** `getCatImages`, `humanAge`, `lifeStage`, `Stage`, `SENIOR_STAGES`, `Food`/`Safety`/`SAFETY_META`, `SignalGroup`/`Signal` names used consistently across tasks.
- **No test runner:** intentional — verification is tsc + build + manual, matching the project's existing gates.
