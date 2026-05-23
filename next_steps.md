# Next steps — owner inbox

Raw wishlist captured by the owner, reformatted into actionable backlog items.
None of these are implemented yet. For the curated multi-wave roadmap (Done /
A–E waves), see [`proposed_next_steps.md`](proposed_next_steps.md). When an
item here ships, move it under the appropriate wave in that file.

---

## Navigation / shell

- **Games hub (`/games`) + nav grouping.** `/catdle` and `/quiz` currently sit
  flat in the navbar. Group them behind a `Games ▸` entry (matching the
  existing `Culture ▸` and `Tools ▸` pattern) and add a `/games` landing page
  that links to them and to any future games (e.g. cat memory match, sliding
  puzzle, daily cat trivia).
  *Files:* `web/src/app/layout.tsx` (navLinks), new `web/src/app/games/page.tsx`.

- **Random content page (`/random`).** A single route that picks a random item
  from a category at random — a brand, a legend, an idiom, a coat pattern, a
  big cat, a calendar date, a name — and renders the existing card for it.
  Encourages serendipitous browsing.
  *Files:* new `web/src/app/random/page.tsx`, reuse existing `lib/*.ts` data.

---

## LLM-powered "Ask the AI" across checkers

`/can-cats-eat` already has the **Ask the AI** pattern (Adesso AI Hub +
Wikimedia/Pexels image lookup, Langfuse-traced, in-memory cache, rate-limited
— see `lib/aiFoodCheck.ts` + `app/api/food-check/route.ts`).

Replicate the same shape across the other checkers / pickers wherever an
unknown query is plausible:

- **`/plants`** — "is this plant safe for cats?" lookup for items not in
  `lib/plants.ts`.
- **`/breeds`** — "describe this breed" / "what breed is closest to…" for
  freeform input.
- **`/names`** — "suggest names matching this vibe" generator.
- **`/body-language`** — "decode this behaviour" freeform input.
- **`/coats`** — "identify this pattern" (works best together with the
  upload-a-photo analyser below).

Each tool needs a tiny `lib/ai<Topic>Check.ts` + `app/api/<topic>-check/route.ts`
mirroring the food-check shape; share the rate-limit + cache plumbing.

---

## Sound design

- **Spotify cat playlist embed on `/culture/music`.** Today the page only
  text-links to individual Spotify tracks (`spotify_url` in `lib/catMusic.ts`).
  Add an embedded Spotify playlist iframe at the top of the page, then keep
  the curated per-track list below as a "table of contents". Need: a curated
  Spotify playlist URL.
  *Files:* `web/src/app/culture/music/page.tsx`.

- **Subtle meow on click (opt-in).** A short, friendly meow when clicking
  interactive elements — purely decorative. Must be:
  - **off by default**, with a global toggle stored in `localStorage`
    (alongside the theme toggle in the header),
  - rate-limited (no more than one sound per ~500ms, no sound on keyboard
    focus, no sound on form inputs),
  - tiny WAV/OGG asset in `public/sounds/` (or synthesised via Web Audio like
    `PurrPlayer` already does — keeps the bundle leaner).

  *Files:* new `web/src/components/ClickSoundProvider.tsx` (client), wire from
  `app/layout.tsx`, extend `ThemeToggle` or add a sibling `SoundToggle`.

---

## Content categories (new routes)

- **`/memes` — cat memes & jokes.** Nyan Cat lore, Grumpy Cat, "I can has
  cheezburger", LOLcats history; plus a rotating set of cat jokes/puns.
  Respect the guardrail: **no copyrighted memes rehosted** — link out to Know
  Your Meme entries for the iconic ones, use only freely-licensed images
  where embedding makes sense, write original explanatory blurbs. Jokes
  should be original or clearly public-domain.
  *Files:* new `lib/memes.ts` + `lib/catJokes.ts`, new `app/memes/page.tsx`.

- **`/charities` — cat charity directory.** Link-out directory of reputable
  cat charities (Alley Cat Allies, Best Friends Animal Society, International
  Cat Care, regional rescues, TNR networks). Same format as `/links`
  (link-out only, original blurbs, badge per scope: global / regional / TNR /
  sanctuary).
  *Files:* new `lib/charities.ts`, new `app/charities/page.tsx`.

- **Expand `/brands` well beyond 33 entries.** Owner wants "way more
  examples." Areas under-represented today: pet insurance, vet telehealth,
  cat-specific photographers, automatic feeders, smart litter boxes, cat
  furniture makers, art prints / etsy stores, subscription boxes, training
  apps, raw-food brands. Aim for 75–100 entries.
  *Files:* `web/src/lib/brands.ts`. Research artifact lives in
  `docs/compass_artifact_wf-ba5d9a5f-…_text_markdown.md`.

- **More links in `/links`.** Owner explicitly asked for more. Already 67
  entries; aim for 100+ across communities, blogs, YouTube channels,
  podcasts, breed clubs, science/research bodies.
  *Files:* `web/src/lib/catLinks.ts`.

---

## New tools

- **`/analyze` — upload a photo, get an analysis.** User uploads a cat photo
  and gets: dominant coat colour/pattern, closest breed guess, ballpark age,
  any visible special-needs hints (e.g. heterochromia, polydactyly, blue/deaf
  white-cat correlation). Needs a vision-capable model — check whether
  Adesso AI Hub serves one (and route via the same `clients.py`/AI Hub
  pattern, not a vendor SDK). Privacy: process in-memory only, never store
  the upload server-side, disclose all of this prominently.
  *Files:* new `app/analyze/page.tsx`, new `lib/aiPhotoAnalyse.ts`, new
  `app/api/analyse-cat/route.ts`. Likely a **spike** first — confirm AI Hub
  supports vision and the latency/cost are acceptable.

- **Lost-cat helper.** *(Ambiguous in the source note — "help me find missing
  cat advertisement". Two reasonable readings, please pick one.)*
  - **(a) Lost-cat poster generator:** form (cat name, photo upload, area,
    contact, reward) → printable PDF/PNG poster + a checklist of where to
    post (microchip registry, local Facebook groups, PetFBI, ASPCA tools).
  - **(b) Find-more-cat-ads directory:** a sourcing page that helps the owner
    discover more cat brands/products to add to `/brands`. Internal tool,
    not user-facing.

  Default to (a) — it's directly useful to visitors and a strong SEO target.
  *Files:* new `app/lost-cat/page.tsx`, new `lib/lostCatChecklist.ts`,
  optionally a `LostCatPosterGenerator.tsx` client component.

---

## Quality / housekeeping

- **More content and more links — general.** Ongoing. Each pass: pick one of
  the `/culture/*` sub-pages or one of the tools and add 5–10 more entries
  with original wording + Wikimedia Commons or text-only fallback. Keep the
  no-DB, no-scraping pattern.

---

## Recommended sequencing

1. **Quick wins (a day total):** nav grouping (`Games ▸`), `/random`, Spotify
   embed on `/culture/music`. Touches one to three files each.
2. **One content route per week:** `/memes`, then `/charities`. Both
   link-out only; same shape as `/legends` / `/links`.
3. **Brands + links expansion** in parallel with the content routes — drop
   in 10–20 new entries per pass.
4. **Click-sound:** small but UX-fraught (don't ship without the toggle).
5. **Ask-the-AI replication across checkers:** start with `/plants`
   (highest-stakes, same data shape as food), then `/names`, then `/breeds`.
6. **Photo upload analyser:** spike first to confirm AI Hub vision support
   and per-call cost, then build.
7. **Lost-cat helper:** confirm interpretation (poster vs sourcing) before
   building.
