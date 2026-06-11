# CLAUDE.md

Operating manual for working in this repo. Read `PROJECT.md` for the full spec (what to build); this file is **how to build it**. When the two conflict, ask.

## What this is
NekoClub — an agent-curated cat site (originally a local PoC, now well past it at the owner's direction). Python agents fetch & score cat content into a **committed SQLite database**; a Next.js app reads it **at build time**. Plus a Japanese-post recreator, games, tools, a gear shelf, and a site-wide easter-egg system. **Still: no auth, no Docker.** In scope (owner-directed): the **Vercel** deploy and a **scaffolded-but-inactive** GitHub Actions daily refresh. The agents still run by hand locally.

- **Live at https://nekoclub.vercel.app** (Vercel, public; auto-deploys from `main`).
- **Supabase is GONE (June 2026)** — the owner lost free access; the old project is deleted. The DB is now `web/data/nekoclub.db` (SQLite, **committed to git**). Content updates = run agents → commit the db → Vercel rebuilds the static feeds. The `.db` is binary: **never merge-resolve it** — regenerate with the agents. Old `SUPABASE_*` env vars are obsolete everywhere (delete from Vercel).

## North-star (why this exists)
Owner's goal: a cat content/info/news hub that **aggregates content and engages users** to generate **passive income** (affiliate marketing, SEO, viral reach). The PoC below is deliberately tiny — it proves the agent-curation + recreation loop. Revenue surfaces (affiliate recs, blog/SEO, breed wiki) live in PROJECT.md's post-PoC roadmap; **don't build them now** (see Scope discipline).

## Repo docs (what's a spec vs. what isn't)
- `PROJECT.md` — the build spec (what to build). Authoritative for the PoC.
- `CLAUDE.md` (this file) — how to build it, plus the north-star above.
- `cats.md` — background cat reference material. **Not a spec; don't build from it.**

## Step zero (before any secrets)
This repo is git-initialized with a single root `.gitignore` covering `.env*`, `.venv/`, `node_modules/`, `.next/`. **All secrets live in one root `.env`** (gitignored): the agents load it (`agents/newsroom/clients.py`) and the web app loads it too (`web/next.config.ts` via `process.loadEnvFile`). Copy `.env.example` → `.env`. There are no per-app env files.

## Architecture (two halves, one contract)
- `agents/` (Python) **writes** curated rows into `web/data/nekoclub.db` via `agents/newsroom/db.py` (schema auto-applied from `db/schema.sql`).
- `web/` (Next.js) **reads** those rows at **build time** via `web/src/lib/db.ts` (better-sqlite3, read-only, fail-soft → empty feeds if the file is missing). Feed pages are statically prerendered; `/random` stays force-dynamic (it uses no DB).
- They share **only the SQLite schema** (`db/schema.sql`) — there is no API between them. Don't create one.

## Tech stack (do not substitute without asking)
- Agents: **Python 3.12 + uv**, **LangChain** (`langchain-openai` `ChatOpenAI`) pointed at the **Adesso AI Hub** (OpenAI-compatible endpoint), **Pydantic** (typed LLM outputs via `with_structured_output`), **Langfuse** (tracing via its LangChain callback), `httpx`, `feedparser`, stdlib `sqlite3` (via `newsroom/db.py`). **No vendor LLM SDK** — all LLM calls go through AI Hub/LangChain.
- LLM model: configured via env (`AIHUB_MODEL`, default `gpt-oss-120b-sovereign`), with optional `AIHUB_MODEL_SCORING` / `AIHUB_MODEL_WRITER` overrides. Don't hardcode model names in code. Gotcha (2026-06-10): when the default's upstream 502s, override per-run (e.g. `AIHUB_MODEL=gpt-4.1-mini make judge`); avoid reasoning models for structured calls — they blow the 1024-token cap thinking (`LengthFinishReasonError`).
- Web: **Next.js 16** (App Router, TypeScript, Turbopack-default), **Tailwind v4** (CSS-first; no `tailwind.config.js` — config lives in `globals.css`), `better-sqlite3` (build-time reads only; listed in `serverExternalPackages`). No extra UI/component library unless asked — the interactive layer (particles, springs, SFX) is hand-rolled vanilla.
- DB: **SQLite**, committed at `web/data/nekoclub.db` (must live under `web/` — Vercel Root Directory is `web`).

## Commands
```bash
# from the repo root, the Makefile wraps everything:
make setup     # uv sync + pnpm install
make agents    # scout -> judge -> japan -> news, in order (no scheduler; just sequential)
make web       # Next.js dev server at http://localhost:3000
make lint      # ruff check + format
make build     # production Next.js build (prerenders the feeds from the db)
make test      # build + Playwright e2e suite, headless — same as CI (.github/workflows/ci.yml)
               # visible runs: cd web && pnpm test:e2e:ui (inspector) or pnpm test:e2e:headed
make db        # initialize an empty web/data/nekoclub.db from db/schema.sql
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
Makefile                       # make agents / scout / judge / japan / news / web / lint / db
db/schema.sql                  # the SQLite contract (items, item_scores, articles, news)
web/data/nekoclub.db           # the committed database (binary — regenerate, never merge-resolve)
agents/newsroom/{clients,db,scout,judge,japan,news}.py

# App routes (App Router, all under web/src/app/<route>/page.tsx unless noted)
#   DB-backed:   /  (photos), /videos, /news, /japan
#   No-DB game:  /catdle
#   No-DB tools: /tools (+ /tools/{food-cost,kitten-growth,pregnancy,vaccinations,
#                first-aid,adoption,cat-cafe-finder}), /names, /plants, /coats,
#                /zodiac, /breeds, /cat-years, /can-cats-eat, /body-language, /sounds
#   No-DB content: /quiz, /legends, /culture (+ /culture/{idioms,meanings,famous,
#                  science,art,music,screen,big-cats,calendar})
#   Affiliate:   /brands (32 brands) + /gear (22 products, category-grouped)
#   Directory:   /links   (67-entry vetted cat-web directory, link-out only)
#   Hidden:      /litterbox (easter-egg tracker, noindex — not in nav)
#   Boilerplate: /disclosure
#   API routes:  web/src/app/api/food-check/route.ts  (AI Hub food lookup)
#                web/src/app/api/boop/route.ts  (global boop counts — Upstash REST, optional env)
#   OG images:   file-convention opengraph-image.tsx (root, /breeds/[slug], 7 top routes) via lib/og.tsx
web/src/app/{sitemap,robots,manifest}.ts                 # SEO + PWA
web/src/app/{layout,globals.css,icon.svg}                # shell + theme + favicon

web/src/components/
  # DB-backed cards + feed
  ContentCard.tsx NewsCard.tsx ArticleCard.tsx GifCard.tsx KineticDivider.tsx
  BoopButton.tsx ShareButton.tsx StickerModeToggle.tsx LiteEmbed.tsx
  # Games / interactive widgets
  CatdleBoard.tsx QuizBoard.tsx LegendCard.tsx PurrPlayer.tsx BreedPicker.tsx
  CatAgeCalculator.tsx FoodChecker.tsx BodyLanguageGuide.tsx
  FoodCostCalculator.tsx KittenGrowthCalculator.tsx PregnancyCalculator.tsx
  PlantChecker.tsx NameGenerator.tsx ZodiacFinder.tsx
  # Shell / monetisation
  Hero.tsx Footer.tsx ThemeToggle.tsx SoundToggle.tsx AffiliateCard.tsx RelatedGear.tsx
  # Interactive layer
  fx/{FxCanvas,CursorFx,Mascot,StickerBoard,Reveal}.tsx
  eggs/{EggProvider,LitterBox}.tsx

web/src/lib/
  db.ts markdown.ts catImages.ts images.ts              # infra / data helpers
  sfx.ts fx.ts eggs.ts mode.ts useReveal.ts             # interactive layer (SFX, particles, eggs, modes)
  words.ts quiz.ts legends.ts breeds.ts                  # game / content data
  catAge.ts foods.ts bodyLanguage.ts plants.ts coats.ts  # tool data
  foodCost.ts kittenGrowth.ts pregnancy.ts vaccinations.ts firstAid.ts
  names.ts zodiac.ts                                     # generators
  aiFoodCheck.ts                                         # AI Hub food lookup
  shareLinks.ts og.tsx                                   # share intents + OG-card renderer
  kv.ts boops.ts                                         # Upstash REST + boop batching (fail-soft)
  products.ts brands.ts catLinks.ts                      # affiliate + directory
  idioms.ts meaningsOfCat.ts famousCats.ts catScience.ts # /culture content
  catArt.ts catMusic.ts catScreen.ts bigCats.ts catCalendar.ts
```

## Data contract (SQLite — `db/schema.sql`)
- `items`: source, external_id, title, url, thumbnail, media_type (`image`|`video`|`gif`), embed_html, **author, permalink** (credit line on cards), **width, height** (masonry aspect ratios), UNIQUE(source, external_id).
- `item_scores`: item_id PK, viral_potential, family_friendly, ai_title, ai_blurb, safe (booleans stored 0/1; `db.py`/`db.ts` normalize).
- `articles`: slug, title, body_md, source_url.
- `news`: external_id (UNIQUE), headline, summary_md, source_name, source_url, published_at — worldwide cat news, original AI summaries, wholesome only.
Changing this schema is a breaking change to both halves — call it out explicitly. The schema is applied idempotently on every agent `db.connect()`.

## Agent rules
- Each agent is a standalone module, runnable on its own. **Fail soft**: wrap each source in try/except so one bad feed never aborts the run.
- **Idempotent**: upsert on `(source, external_id)`; re-running scout must not duplicate rows.
- Define every LLM output as a **Pydantic model** and fill it via LangChain's `with_structured_output(Model)` (in `clients.structured_call`) — don't parse free-text JSON by hand.
- **All LLM calls go through the traced helpers** in `clients.py` (`structured_call` / `text_call`), which attach the Langfuse LangChain callback. No untraced model calls, no direct SDK calls.
- `scout` content sources: **TheCatAPI** (images, keyless, 3 calls/run) + **YouTube channels** (env `YOUTUBE_CHANNEL_IDS` comma list, legacy `YOUTUBE_CHANNEL_ID` fallback; RSS → oEmbed for `embed_html`) + **Reddit cat subs** (env `REDDIT_SUBS`; official OAuth via free script app `REDDIT_CLIENT_ID`/`REDDIT_CLIENT_SECRET`, else tries the keyless JSON endpoint and **skips gracefully when Reddit 403-blocks it** — image posts only, stored with `author` + `permalink` credit) + **Giphy** (env `GIPHY_API_KEY`, G-rated search, `media_type='gif'`, `thumbnail`=still frame; unset = skipped) + **curated TikTok video URLs** (env `TIKTOK_VIDEO_URLS` → TikTok oEmbed) + **curated Instagram post/reel URLs** (env `INSTAGRAM_POST_URLS`; we build the embed blockquote ourselves; `embed.js` hydrates) + **curated Pinterest pin URLs** (env `PINTEREST_PIN_URLS`; keyless `embedPin` widget; `media_type='image'`). Official APIs/embeds only — no scraping; credit + link out for everything fetched.
- `judge` returns: viral_potential 0–100, family_friendly, ai_title (≤8 words), ai_blurb (≤200 chars, **original wording — never copy source text**), safe.
- `japan` does two LLM calls: (1) translate to English as raw material, (2) **rewrite into an original English post** that **cites and links `source_url`**. Never store/publish a verbatim translation.
- `news` searches **Google News RSS** for cat stories worldwide; one LLM call per story writes an **original** headline + summary and judges tone. **Store only wholesome items** (skip cruelty/death/distressing). Link out to the source — never rehost the article body.

## Web conventions
- Server Components by default; feed pages read SQLite at build time via `lib/db.ts` and are **statically prerendered** (don't re-add `force-dynamic` to them). Client Components only for interactivity.
- `ContentCard` renders by `media_type`: `video` → inject `embed_html` (oEmbed iframes are trusted here), `image` → `next/image`, `gif` → `GifCard` (still-first, animates on viewport entry, tap-to-play under reduced motion). Cards show `by {author} ↗` credits when present. **Embeds never go inside the CSS-columns masonry** (their late hydration reflows it) — embeds live in fixed-aspect grids (`/videos`).
- Tailwind utilities only; keep components small and typed. localStorage is allowed for client-side personal state (theme `theme`, sound `neko-sound`, mode `neko-mode`, eggs `neko-eggs`, boops `neko-boops`, Catdle) — always inside try/catch, always read in effects (SSR renders neutral; no hydration mismatches).
- **Interactive layer rules** (see the brief `cat-aggregator-interactive-refactor-reference.md` §6): sound muted by default until the visible header toggle; every effect has a `prefers-reduced-motion` fallback; randomness/time only in effects/handlers or the pre-paint inline script (never in render); keyboard egg listeners bail when typing in fields; interruptive eggs are session-rate-limited and dismissible; heavy modules (StickerBoard physics, Mascot) load lazily.
- Catdle uses **no DB** — words live in `web/src/lib/words.ts`.
- **Search index** (`web/src/lib/searchIndex.ts`): server-safe module that builds a flat `SearchEntry[]` from content libs + a hand-written route manifest. The `/search-index.json` route (`web/src/app/search-index.json/route.ts`, `force-static`) serialises it at build time. **When you add a new content lib or route, add a mapping block in `searchIndex.ts`.**
- The `/quiz`, `/legends`, `/sounds`, `/breeds`, `/cat-years`, `/can-cats-eat`, `/body-language` tabs are **client/static, no DB** — content curated (original wording) in `lib/{quiz,legends,breeds,catAge,foods,bodyLanguage}.ts`; cat sounds are synthesised via Web Audio (no audio files). Tool tabs may fetch decorative photos from **TheCatAPI** (keyless) via the **fail-soft** `lib/catImages.ts` helper — it returns `[]` on any error so a dead API never breaks a page; pages degrade to text-only. The `/japan` (`ArticleCard`) and `/news` (`NewsCard`) cards also show a decorative `getCatImages` photo on top via the same fail-soft path (the `articles`/`news` rows carry no image yet — see PROJECT.md for the future agent-picked-image step).
- **Design system (June 2026)**: sticker-wall × clean-maximalist hybrid in **magenta `#D1126B`/`#FF2E9B` + electric lime `#C8FF2E` + navy `#14215A`** on cream (light) / navy-first (dark). All theming flows through the CSS variables + `@theme inline` in `globals.css` — restyle via tokens, not per-page CSS. Utilities: `.sticker-card` `.sticker-panel[data-tone]` `.tape` `.sticker-chip` `.hatch` `.doodle-grid` `.kinetic-display(--duo)` `.reveal-*`. AA rules (documented in `globals.css`): lime is never text on light backgrounds; `#D1126B` is the only magenta used as body-text/links. Display font: **Bricolage Grotesque**; oversized h1/h2 clamps are intentional. Four theme states: light/dark (`.dark`) × Cat/Sleepy modes (`html[data-mode]`, unlockable via eggs) — all applied pre-paint by the no-flash script. The original cat cursors stay (`cat-cursor.svg` head = logo/favicon, `cat-paw.svg` on interactive), now in pop magenta, plus the `CursorFx` trailing ring (fine-pointer only). Still **no copyrighted characters** (the fly-by egg is original art linking to nyan.cat).
- **Affiliate** cards (`AffiliateCard`) link to **real product pages** (22 products in `lib/products.ts`, surfaced on `/gear`, home picks, and `RelatedGear` strips) with `rel="sponsored nofollow"` + a disclosure; **not yet monetised** (no retailer tag). The `Footer` social/newsletter/sign-in items are still placeholders.
- **SEO/GEO**: per-page `metadata` + OG/twitter copy on top pages, root JSON-LD (`WebSite` + `Organization`), ItemList on `/gear`/`/brands`/`/breeds`, FAQPage on `/can-cats-eat`, `app/sitemap.ts` + `app/robots.ts` (`/litterbox` + `/random` are noindexed via **page-level `metadata.robots`**, not robots.txt, and stay out of the sitemap). Render JSON-LD as a `<script type="application/ld+json">{string}</script>` text child (no raw-HTML injection). Never fabricate review/price data in JSON-LD. `ShareButton` (Web Share API + clipboard fallback; `menu` prop adds a popover of platform intent links built by `lib/shareLinks.ts` — pure URLs, no SDKs, UTM-tagged only on own-origin links) is the standard share affordance. OG images are **file-convention `opengraph-image.tsx`** rendered at build via the shared `lib/og.tsx` card (hardcoded design tokens, **no remote fetches** — the build must never depend on network).
- **Official-embed data convention**: content libs (`catScreen.ts`, `catMusic.ts`, `famousCats.ts`) carry optional `youtubeId` fields — only ids verified via the keyless YouTube oEmbed endpoint to an **official channel** (studio/label/creator), recorded in a trailing comment per id. Pages render them with `LiteEmbed` (click-to-load, no third-party script until tap). No verified official upload → the entry stays link/text-only.
- **Global boops**: `/api/boop` (clone of the food-check route pattern) backed by Upstash Redis REST via `lib/kv.ts`; env-gated (`UPSTASH_REDIS_REST_URL`/`UPSTASH_REDIS_REST_TOKEN`), counts are cosmetic + anonymous, and everything fails soft to the original localStorage-only behaviour when unset. Client batching in `lib/boops.ts` (one GET per page, one POST per key per 2s).
- **Vercel deploy:** Root Directory is `web`. Framework is pinned in `web/vercel.json` as `{"framework":"nextjs"}` — without that pin, Vercel's import detects `framework: null` and every route 404s despite a clean build. Don't remove `web/vercel.json`.

## Guardrails (non-negotiable)
- **Embeds + licensed APIs only.** Never scrape-and-rehost third-party images/videos/article bodies. Link out for RSS; embed (don't download) for video.
- **Japanese posts are recreated, not republished.**
- **Secrets** live in a single **root `.env`** (gitignored), shared by the agents and the web app (see Step zero). On Vercel only `NEXT_PUBLIC_SITE_URL` (+ optional `AIHUB_*`/`LANGFUSE_*`/`PEXELS_API_KEY` for the food-check API route) is needed; CI gets the agent-side set as GitHub Actions secrets. Never hardcode keys, never commit env files. The committed `web/data/nekoclub.db` contains only public curated content — never write anything secret into it.
- **Fail soft everywhere** — a dead feed or LLM timeout must not crash the site or the whole agent run.

## Scope discipline — do NOT build (parked)
Auth/accounts · Docker · Meme Battle/voting · uploads/Cat of the Week · blog/Writer · Editor agent · the remaining Phase 1–4 roadmap in PROJECT.md's appendix. If a change seems to need one of these, stop and ask first. (No longer parked, owner-directed: Vercel deploy; *scaffolded, inactive* daily refresh; **Reddit + Giphy feeds** (June 2026); the interactive refactor per `cat-aggregator-interactive-refactor-reference.md`; `/gear` product links; SEO/share pass; **engagement wave (June 2026)**: platform share intents + build-time OG images + env-gated anonymous global boop counts — see `README.md`. Auth/comments stay parked on `main`; a dormant, env-gated Clerk implementation lives on the `feat/user-interaction` branch for when traffic justifies it.)

**Built beyond the original PoC:** `news` agent + `/news` News Desk (worldwide cat-news researcher via Google News); content/tool tabs `/quiz` (randomised each play), `/legends` (PD/CC Wikimedia images where licensing allows, else emoji), `/sounds`, `/breeds`, `/cat-years` (age calculator), `/can-cats-eat` (food safety checker — entries now carry real Wikimedia Commons photos and an **"Ask the AI"** lookup that calls Adesso AI Hub via `web/src/app/api/food-check/route.ts` + `lib/aiFoodCheck.ts` with Wikimedia/Pexels image lookup + Langfuse tracing; cached in-memory; rate-limited), `/body-language` (behaviour decoder) (client, no-DB; decorative photos via fail-soft TheCatAPI); the Living Feed **split into `/` (photos) and `/videos`** by `media_type`; **TikTok** embeds in `scout`; a warm light/dark theme toggle; SEO (sitemap/robots/JSON-LD); affiliate + social/newsletter **placeholders**; a **Vercel** deploy, and a **scaffolded-inactive** daily-refresh workflow (`.github/workflows/refresh.yml`) — see `README.md`. Added post-PoC at the owner's direction. (Supabase RLS existed in this era; retired with Supabase itself in June 2026.)

**Wave A/B/C/D (May 2026)** — implemented the no-DB content + tools wave from `next_steps.md` (consolidated roadmap). New routes: `/tools` (hub) + `/tools/food-cost`, `/tools/kitten-growth`, `/tools/pregnancy`, `/tools/vaccinations`, `/tools/first-aid`, `/tools/adoption` (Petfinder placeholder), `/tools/cat-cafe-finder` (Maps placeholder); `/names`, `/plants`, `/coats`, `/zodiac`; `/culture` (hub) + `/culture/{idioms,meanings,famous,science,art,music,screen,big-cats,calendar}`; `/brands` (32 curated brands across 8 categories, reusing `AffiliateCard`, with `rel="sponsored nofollow"`); `/links` (67-entry vetted cat-web directory, link-out only); `/disclosure` (affiliate disclosure). Affiliate research lives in `docs/compass_artifact_wf-ba5d9a5f-5db2-4384-aba8-8f7edf97aeab_text_markdown.md` and is paraphrased into `lib/brands.ts`. All content original-wording; images are Wikimedia Commons (PD/CC) with attribution + Commons file URL, otherwise emoji/text-only fallback.

**Interactive refactor + SQLite migration (June 2026)** — owner-directed, from the imported brief `cat-aggregator-interactive-refactor-reference.md` (a taste/goal document: kinetic Gen-Z frontend, easter eggs as the headline feature). Delivered in one branch: (1) **Supabase → committed SQLite** (`db/schema.sql`, `agents/newsroom/db.py`, `web/src/lib/db.ts`, static feed pages, refresh workflow now commits the db); (2) **scout expansion** — Reddit (OAuth w/ graceful keyless-blocked fallback), Giphy GIFs, multi-YouTube, 3× TheCatAPI, `author`/`permalink`/`width`/`height` credit+layout columns; (3) **design system** — dither look removed, sticker×maximalist utilities, magenta/lime/navy tokens, Bricolage Grotesque, masonry wall w/ credits + GifCard + KineticDivider + Reveal; (4) **interactive layer** — `sfx.ts` (muted default) + SoundToggle, FxCanvas particles/fly-by/zoomies, 13-egg system + `/litterbox` tracker, Cat/Sleepy modes, CursorFx magnetic ring, Mascot, StickerBoard spring physics (lazy); (5) **monetise/SEO** — `/gear` (22 products), RelatedGear strips, ItemList/FAQ/Organization JSON-LD, OG copy, ShareButtons. Constraints honored: reduced-motion fallbacks, no hydration mismatches, muted-by-default sound, lazy heavy modules, eggs never gate content.

## Build order
schema → `clients.py` → `scout` (verify rows) → `judge` (verify scores) → web **Photo Wall** → `japan` (verify article) → **/japan** → **Catdle**. Get each step working before the next.

## Definition of done (current)
`make agents` (writes the db), `make build` green (feeds prerender with content), `make web`, and on localhost see: the masonry photo wall with scored cards + credits, /videos with embeds, /news + /japan populated, a playable Catdle, and at least the core-five eggs firing (Konami, "meow", logo ×9, deep scroll, console) with the litter box counting them.
