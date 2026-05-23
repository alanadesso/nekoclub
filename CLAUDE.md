# CLAUDE.md

Operating manual for working in this repo. Read `PROJECT.md` for the full spec (what to build); this file is **how to build it**. When the two conflict, ask.

## What this is
NekoClub — an agent-curated cat site (originally a local PoC, now growing post-PoC at the owner's direction). Python agents fetch & score cat content into Supabase; a Next.js app reads it. Plus a Japanese-post recreator and a daily word game. **Still: no auth, no Docker.** Now in scope (owner-directed): a **Vercel** deploy of the web app and a **scaffolded-but-inactive** GitHub Actions daily refresh. The agents still run by hand locally.

- **Live at https://nekoclub.vercel.app** (Vercel, public; auto-deploys from `main`).
- **Supabase RLS is ON** — `anon` is read-only, `service_role` (agents) bypasses RLS for writes. Apply/re-apply via `supabase/rls.sql` (idempotent). Required before exposing the anon key publicly.

## North-star (why this exists)
Owner's goal: a cat content/info/news hub that **aggregates content and engages users** to generate **passive income** (affiliate marketing, SEO, viral reach). The PoC below is deliberately tiny — it proves the agent-curation + recreation loop. Revenue surfaces (affiliate recs, blog/SEO, breed wiki) live in PROJECT.md's post-PoC roadmap; **don't build them now** (see Scope discipline).

## Repo docs (what's a spec vs. what isn't)
- `PROJECT.md` — the build spec (what to build). Authoritative for the PoC.
- `CLAUDE.md` (this file) — how to build it, plus the north-star above.
- `cats.md` — background cat reference material. **Not a spec; don't build from it.**

## Step zero (before any secrets)
This repo is git-initialized with a single root `.gitignore` covering `.env*`, `.venv/`, `node_modules/`, `.next/`. **All secrets live in one root `.env`** (gitignored): the agents load it (`agents/newsroom/clients.py`) and the web app loads it too (`web/next.config.ts` via `process.loadEnvFile`). Copy `.env.example` → `.env`. There are no per-app env files.

## Architecture (two halves, one contract)
- `agents/` (Python) **writes** curated rows to Supabase.
- `web/` (Next.js) **reads** those rows.
- They share **only the Supabase schema** — there is no API between them. Don't create one.

## Tech stack (do not substitute without asking)
- Agents: **Python 3.12 + uv**, **LangChain** (`langchain-openai` `ChatOpenAI`) pointed at the **Adesso AI Hub** (OpenAI-compatible endpoint), **Pydantic** (typed LLM outputs via `with_structured_output`), **Langfuse** (tracing via its LangChain callback), `httpx`, `feedparser`, `supabase`. **No vendor LLM SDK** — all LLM calls go through AI Hub/LangChain.
- LLM model: configured via env (`AIHUB_MODEL`, default `gpt-oss-120b-sovereign`), with optional `AIHUB_MODEL_SCORING` / `AIHUB_MODEL_WRITER` overrides. Don't hardcode model names in code.
- Web: **Next.js 16** (App Router, TypeScript, Turbopack-default), **Tailwind v4** (CSS-first; no `tailwind.config.js` — config lives in `globals.css`), `@supabase/supabase-js`. No extra UI/component library unless asked.
- DB: **Supabase** (free cloud project).

## Commands
```bash
# from the repo root, the Makefile wraps everything:
make setup     # uv sync + pnpm install
make agents    # scout -> judge -> japan -> news, in order (no scheduler; just sequential)
make web       # Next.js dev server at http://localhost:3000
make lint      # ruff check + format
make build     # production Next.js build — closest thing to a CI check (no test suite exists)
# individual agents: make scout | make judge | make japan | make news

# or by hand:
cd agents && uv sync
uv run python -m newsroom.scout      # fetch images + YouTube/TikTok/Instagram/Pinterest embeds -> items
uv run python -m newsroom.judge      # score items -> item_scores
uv run python -m newsroom.japan      # 1 JP post -> translate -> rewrite -> articles
uv run python -m newsroom.news       # worldwide cat news -> wholesome summaries -> news
```
Use `uv add <pkg>` (never edit deps by hand or use pip). Use `pnpm` (never npm/yarn).

## Repo structure
```
Makefile                       # make agents / scout / judge / japan / news / web / lint
supabase/schema.sql            # the contract (items, item_scores, articles, news)
agents/newsroom/{clients,scout,judge,japan,news}.py

# App routes (App Router, all under web/src/app/<route>/page.tsx unless noted)
#   DB-backed:   /  (photos), /videos, /news, /japan
#   No-DB game:  /catdle
#   No-DB tools: /tools (+ /tools/{food-cost,kitten-growth,pregnancy,vaccinations,
#                first-aid,adoption,cat-cafe-finder}), /names, /plants, /coats,
#                /zodiac, /breeds, /cat-years, /can-cats-eat, /body-language, /sounds
#   No-DB content: /quiz, /legends, /culture (+ /culture/{idioms,meanings,famous,
#                  science,art,music,screen,big-cats,calendar})
#   Affiliate:   /brands  (32 curated brands across 8 categories, AffiliateCard)
#   Directory:   /links   (67-entry vetted cat-web directory, link-out only)
#   Boilerplate: /disclosure
#   API routes:  web/src/app/api/food-check/route.ts  (AI Hub food lookup)
web/src/app/{sitemap,robots}.ts                          # SEO
web/src/app/{layout,globals.css,icon.svg}                # shell + theme + favicon

web/src/components/
  # DB-backed cards
  ContentCard.tsx NewsCard.tsx ArticleCard.tsx
  # Games / interactive widgets
  CatdleBoard.tsx QuizBoard.tsx LegendCard.tsx PurrPlayer.tsx BreedPicker.tsx
  CatAgeCalculator.tsx FoodChecker.tsx BodyLanguageGuide.tsx
  FoodCostCalculator.tsx KittenGrowthCalculator.tsx PregnancyCalculator.tsx
  PlantChecker.tsx NameGenerator.tsx ZodiacFinder.tsx
  # Shell / monetisation
  Hero.tsx Footer.tsx ThemeToggle.tsx AffiliateCard.tsx

web/src/lib/
  supabase.ts markdown.ts catImages.ts images.ts        # infra / data helpers
  words.ts quiz.ts legends.ts breeds.ts                  # game / content data
  catAge.ts foods.ts bodyLanguage.ts plants.ts coats.ts  # tool data
  foodCost.ts kittenGrowth.ts pregnancy.ts vaccinations.ts firstAid.ts
  names.ts zodiac.ts                                     # generators
  aiFoodCheck.ts                                         # AI Hub food lookup
  products.ts brands.ts catLinks.ts                      # affiliate + directory
  idioms.ts meaningsOfCat.ts famousCats.ts catScience.ts # /culture content
  catArt.ts catMusic.ts catScreen.ts bigCats.ts catCalendar.ts
```

## Data contract (Supabase)
- `items`: source, external_id, title, url, thumbnail, media_type (`image`|`video`), embed_html, UNIQUE(source, external_id).
- `item_scores`: item_id PK, viral_potential, family_friendly, ai_title, ai_blurb, safe.
- `articles`: slug, title, body_md, source_url.
- `news`: external_id (UNIQUE), headline, summary_md, source_name, source_url, published_at — worldwide cat news, original AI summaries, wholesome only.
Changing this schema is a breaking change to both halves — call it out explicitly.

## Agent rules
- Each agent is a standalone module, runnable on its own. **Fail soft**: wrap each source in try/except so one bad feed never aborts the run.
- **Idempotent**: upsert on `(source, external_id)`; re-running scout must not duplicate rows.
- Define every LLM output as a **Pydantic model** and fill it via LangChain's `with_structured_output(Model)` (in `clients.structured_call`) — don't parse free-text JSON by hand.
- **All LLM calls go through the traced helpers** in `clients.py` (`structured_call` / `text_call`), which attach the Langfuse LangChain callback. No untraced model calls, no direct SDK calls.
- `scout` content sources: **TheCatAPI** (images, keyless) + **one** YouTube channel (RSS → YouTube oEmbed for `embed_html`) + **curated TikTok video URLs** (env `TIKTOK_VIDEO_URLS` → TikTok oEmbed; defaults to one @orange.cat899 video) + **curated Instagram post/reel URLs** (env `INSTAGRAM_POST_URLS`; we build the embed blockquote ourselves — IG's oEmbed needs a Meta token — and `embed.js` hydrates it; defaults to one @nala_cat post) + **curated Pinterest pin URLs** (env `PINTEREST_PIN_URLS`; keyless `embedPin` widget hydrated by `pinit.js`; stored as `media_type='image'` so they show on `/`). All keyless, official embeds — no scraping.
- `judge` returns: viral_potential 0–100, family_friendly, ai_title (≤8 words), ai_blurb (≤200 chars, **original wording — never copy source text**), safe.
- `japan` does two LLM calls: (1) translate to English as raw material, (2) **rewrite into an original English post** that **cites and links `source_url`**. Never store/publish a verbatim translation.
- `news` searches **Google News RSS** for cat stories worldwide; one LLM call per story writes an **original** headline + summary and judges tone. **Store only wholesome items** (skip cruelty/death/distressing). Link out to the source — never rehost the article body.

## Web conventions
- Server Components by default; fetch from Supabase server-side. Client Components only for interactivity (Catdle board, vote buttons).
- `ContentCard` renders by `media_type`: `video` → inject `embed_html` (oEmbed iframes are trusted here), `image` → `next/image`.
- Tailwind utilities only; keep components small and typed. No `localStorage`/`sessionStorage` reliance beyond Catdle's local state.
- Catdle uses **no DB** — words live in `web/src/lib/words.ts`.
- The `/quiz`, `/legends`, `/sounds`, `/breeds`, `/cat-years`, `/can-cats-eat`, `/body-language` tabs are **client/static, no DB** — content curated (original wording) in `lib/{quiz,legends,breeds,catAge,foods,bodyLanguage}.ts`; cat sounds are synthesised via Web Audio (no audio files). Tool tabs may fetch decorative photos from **TheCatAPI** (keyless) via the **fail-soft** `lib/catImages.ts` helper — it returns `[]` on any error so a dead API never breaks a page; pages degrade to text-only. The `/japan` (`ArticleCard`) and `/news` (`NewsCard`) cards also show a decorative `getCatImages` photo on top via the same fail-soft path (the `articles`/`news` rows carry no image yet — see PROJECT.md for the future agent-picked-image step).
- **Theme**: warm light + warm dark via a `.dark` class (class-based variant in `globals.css`); `ThemeToggle` + no-flash inline script in `layout.tsx`. Keep it clean/modern: **two tasteful, original cat cursors are allowed** — an idle cat head on `body` (`web/public/cat-cursor.svg`) and a cat paw on interactive elements (`web/public/cat-paw.svg`), both set in `globals.css` with native `auto`/`pointer` fallbacks (Safari ignores SVG cursors); text fields keep the text caret. The same cat-head mark is the site **logo** (next to the "NekoClub" wordmark in `layout.tsx` + `Hero.tsx`) and the **favicon** (`web/src/app/icon.svg`). Still **no copyrighted characters** (e.g. the actual Nyan Cat sprite) and **no animated cursor trails / kitschy easter eggs**.
- **Affiliate** cards (`AffiliateCard`) link to **real product pages** (data in `lib/products.ts`) with freely-licensed representative images and `rel="sponsored nofollow"` + a disclosure; **not yet monetised** (no retailer tag). The `Footer` social/newsletter/sign-in items are still placeholders.
- **SEO/GEO**: per-page `metadata`, root JSON-LD (`WebSite`), `app/sitemap.ts` + `app/robots.ts`. Render JSON-LD as a `<script type="application/ld+json">{string}</script>` text child (no raw-HTML injection).
- **Vercel deploy:** Root Directory is `web`. Framework is pinned in `web/vercel.json` as `{"framework":"nextjs"}` — without that pin, Vercel's import detects `framework: null` and every route 404s despite a clean build. Don't remove `web/vercel.json`.

## Guardrails (non-negotiable)
- **Embeds + licensed APIs only.** Never scrape-and-rehost third-party images/videos/article bodies. Link out for RSS; embed (don't download) for video.
- **Japanese posts are recreated, not republished.**
- **Secrets** live in a single **root `.env`** (gitignored), shared by the agents and the web app (see Step zero). On Vercel, the web app's `SUPABASE_URL`/`SUPABASE_ANON_KEY` come from the dashboard; CI gets them as GitHub Actions secrets. Never hardcode keys, never commit env files, never expose the service key client-side.
- **Fail soft everywhere** — a dead feed or LLM timeout must not crash the site or the whole agent run.

## Scope discipline — do NOT build (parked)
Auth/accounts · Docker · Pexels or extra feeds (Reddit/KYM) · Meme Battle/voting · uploads/Cat of the Week · blog/Writer · Editor agent · the entire Phase 1–4 roadmap in PROJECT.md's appendix. If a change seems to need one of these, stop and ask first. (No longer parked, owner-directed: a Vercel deploy and a *scaffolded, inactive* GitHub Actions daily refresh — see `README.md`.)

**Built beyond the original PoC:** `news` agent + `/news` News Desk (worldwide cat-news researcher via Google News); content/tool tabs `/quiz` (randomised each play), `/legends` (PD/CC Wikimedia images where licensing allows, else emoji), `/sounds`, `/breeds`, `/cat-years` (age calculator), `/can-cats-eat` (food safety checker — entries now carry real Wikimedia Commons photos and an **"Ask the AI"** lookup that calls Adesso AI Hub via `web/src/app/api/food-check/route.ts` + `lib/aiFoodCheck.ts` with Wikimedia/Pexels image lookup + Langfuse tracing; cached in-memory; rate-limited), `/body-language` (behaviour decoder) (client, no-DB; decorative photos via fail-soft TheCatAPI); the Living Feed **split into `/` (photos) and `/videos`** by `media_type`; **TikTok** embeds in `scout`; a warm light/dark theme toggle; SEO (sitemap/robots/JSON-LD); affiliate + social/newsletter **placeholders**; **Supabase RLS** (`supabase/rls.sql`), a **Vercel** deploy, and a **scaffolded-inactive** daily-refresh workflow (`.github/workflows/refresh.yml`) — see `README.md`. Added post-PoC at the owner's direction.

**Wave A/B/C/D (May 2026)** — implemented the no-DB content + tools wave from `next_steps.md` (consolidated roadmap). New routes: `/tools` (hub) + `/tools/food-cost`, `/tools/kitten-growth`, `/tools/pregnancy`, `/tools/vaccinations`, `/tools/first-aid`, `/tools/adoption` (Petfinder placeholder), `/tools/cat-cafe-finder` (Maps placeholder); `/names`, `/plants`, `/coats`, `/zodiac`; `/culture` (hub) + `/culture/{idioms,meanings,famous,science,art,music,screen,big-cats,calendar}`; `/brands` (32 curated brands across 8 categories, reusing `AffiliateCard`, with `rel="sponsored nofollow"`); `/links` (67-entry vetted cat-web directory, link-out only); `/disclosure` (affiliate disclosure). Affiliate research lives in `docs/compass_artifact_wf-ba5d9a5f-5db2-4384-aba8-8f7edf97aeab_text_markdown.md` and is paraphrased into `lib/brands.ts`. All content original-wording; images are Wikimedia Commons (PD/CC) with attribution + Commons file URL, otherwise emoji/text-only fallback.

## Build order
schema → `clients.py` → `scout` (verify rows) → `judge` (verify scores) → web **Living Feed** → `japan` (verify article) → **/japan** → **Catdle**. Get each step working before the next.

## Definition of done (PoC)
Run the three agents, then `pnpm dev`, and on localhost see: a feed of scored cat images + at least one embedded YouTube video, a `/japan` page with one original English post linking its source, and a playable Catdle. That's it — stop there.
