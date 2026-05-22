# NekoClub 🐱

An agent-curated cat site. **Live: https://nekoclub.vercel.app**

- **Python agents** fetch and score cat content into Supabase, summarise worldwide cat news, and recreate a Japanese cat post as an original English article.
- A **Next.js 16 app** reads those rows and renders a curated feed, a news desk, a Japan Corner, cat tools, and a daily word game.

The two halves share **only the Supabase schema** — there is no API between them.

| Surface | What it shows |
|---|---|
| **Photo Feed** (`/`) | Cat photos (TheCatAPI) + embedded Pinterest pins, scored by AI for virality, safety, and family-friendliness. |
| **Videos** (`/videos`) | Embedded YouTube + TikTok + Instagram cat clips, same AI scoring. (The feed is split from `/` by `media_type`.) |
| **News Desk** (`/news`) | Worldwide cat news (Google News), summarised by AI into original briefs — wholesome stories only, always linking the source. Decorative cat photo per card (TheCatAPI, fail-soft). |
| **Japan Corner** (`/japan`) | One Japanese cat blog post, recreated as an original English write-up that credits + links the source (never a verbatim translation). |
| **Breed Picker** (`/breeds`) | Browse all cat breeds (mini-wiki with freely-licensed Wikimedia photos); answer 3 questions to rank them to your lifestyle. No database. |
| **Cat Age Calculator** (`/cat-years`) | Cat years → human years + life stage. No database. |
| **Can Cats Eat This?** (`/can-cats-eat`) | Search a food → safe / caution / toxic. Not vet advice. No database. |
| **Body Language Decoder** (`/body-language`) | What a cat's tail, ears, eyes, posture, and sounds mean. No database. |
| **Legends & Culture** (`/legends`) | Cat myth, internet-famous cats, record-holders, *Cats* the musical, cartoon icons — with freely-licensed Wikimedia photos where one exists (emoji otherwise). No database. |
| **Cat Sounds** (`/sounds`) | Real CC/CC0 cat recordings (Wikimedia Commons) + a synthesised purr/meow/chirp/trill generator (Web Audio API). No database. |
| **Cat Quiz** (`/quiz`) | Trivia + a "which cat are you?" personality quiz, both shareable — randomised each play. No database. |
| **Catdle** (`/catdle`) | A daily 5-letter cat-themed Wordle with a shareable emoji grid. No database. |
| **Langfuse** | Every LLM call (scoring, translate, rewrite, news) is traced. |

Warm light/dark theme toggle (header, top-right). Affiliate cards link to **real products** (not
yet monetised — add a retailer tag in `web/src/lib/products.ts`); social/newsletter/sign-in items
are still **placeholders**. See [`PROJECT.md`](PROJECT.md) for the spec and
[`proposed_next_steps.md`](proposed_next_steps.md) for what's next.

---

## Quickstart (local dev)

**Prerequisites:** **uv** (Python 3.12) · **Node 20+** with **pnpm** (`corepack enable`) · free
**Supabase** + **Langfuse** accounts + **Adesso AI Hub** access. TheCatAPI / YouTube / TikTok /
Instagram / Pinterest need no key.

1. **Database** — create a Supabase project, open the SQL Editor, run
   [`supabase/schema.sql`](supabase/schema.sql) (creates `items`, `item_scores`, `articles`, `news`).
2. **Secrets** — `cp .env.example .env` and fill it in (one shared root `.env`, gitignored — see
   [Environment variables](#environment-variables) below).
3. **Run** — from the repo root the `Makefile` wraps everything:
   ```bash
   make setup     # uv sync + pnpm install
   make agents    # scout -> judge -> japan -> news, in order
   make web       # Next.js dev server at http://localhost:3000
   make lint      # ruff check + format (agents)
   # individual: make scout | judge | japan | news
   ```
   Each agent is idempotent (safe to re-run) and fails soft (one bad feed won't abort the run).

---

## Environment variables

One shared root **`.env`** (gitignored), read by the agents and by the web app
(`web/next.config.ts`). Copy [`.env.example`](.env.example) — content-source URLs ship with real
working defaults. **Never commit real values or expose the service key client-side.**

| Variable | Sensitivity | Notes |
|---|---|---|
| `SUPABASE_URL` | public | `https://wpkvoxvhyskfrqllazwr.supabase.co` |
| `SUPABASE_ANON_KEY` | public | web reads with it; ships to the browser (read-only under RLS) |
| `SUPABASE_SERVICE_KEY` | **secret** | agents write; **bypasses RLS** — never in Vercel/the client |
| `AIHUB_BASE_URL` / `AIHUB_API_KEY` / `AIHUB_MODEL` | key is **secret** | Adesso AI Hub (OpenAI-compatible); optional `AIHUB_MODEL_SCORING` / `AIHUB_MODEL_WRITER` |
| `LANGFUSE_PUBLIC_KEY` / `LANGFUSE_SECRET_KEY` / `LANGFUSE_HOST` | secret key | tracing |
| `YOUTUBE_CHANNEL_ID` · `JAPAN_RSS_URL` · `NEWS_RSS_URL` · `TIKTOK_VIDEO_URLS` · `INSTAGRAM_POST_URLS` · `PINTEREST_PIN_URLS` | public | content sources; real defaults baked in — edit to change |

**Where each goes:** local `.env` = the full set · **Vercel** = only `SUPABASE_URL` + `SUPABASE_ANON_KEY`
· **GitHub Actions secrets** (for the cron) = the agent-side set (`SUPABASE_*`, `AIHUB_*`, `LANGFUSE_*`,
optional `*_URLS`).

---

## Deployment (Vercel) — live

Deployed at **https://nekoclub.vercel.app** (public; safe because RLS is on). Set up via the Vercel
dashboard (the connector can't set env/root/protection):

- **Root Directory:** `web`. **Framework:** Next.js — pinned in [`web/vercel.json`](web/vercel.json)
  (`{"framework":"nextjs"}`). *Gotcha:* without that, the import detected `framework: null` and every
  route 404'd despite a clean build.
- **Env vars:** `SUPABASE_URL` + `SUPABASE_ANON_KEY` only (never the service key). `next.config.ts`
  guards `process.loadEnvFile`, so the missing root `.env` on Vercel is fine.
- **Auto-deploys** from `main`. **Visibility:** public; for private, turn on
  Settings → Deployment Protection → Vercel Authentication.

## Row Level Security

RLS is **ON** (applied 2026-05-22). [`supabase/rls.sql`](supabase/rls.sql) enables RLS on all four
tables with **public read-only** policies for `anon`/`authenticated`; the **service_role** key
(agents) bypasses RLS, so writes keep working. Required before exposing the anon key publicly.

- **Apply / re-apply:** paste `supabase/rls.sql` in the Supabase SQL Editor (idempotent).
- **Verify:** anon `select` returns rows; anon `insert` is rejected with an RLS error; agents still write.
- **Rollback:** `alter table <t> disable row level security;` for each of `items`, `item_scores`,
  `articles`, `news`.

## Daily content refresh (scaffolded, OFF)

[`.github/workflows/refresh.yml`](.github/workflows/refresh.yml) runs `scout → judge → japan → news`.
It's **manual-only** (`workflow_dispatch`) until you uncomment the `schedule:` cron. To enable: add the
agent-side secrets (above) under GitHub → Settings → Secrets → Actions, test via *Run workflow*, then
uncomment the cron.

---

## Repo structure

```
Makefile                                  # make agents / scout / judge / japan / news / web / lint
supabase/{schema.sql,rls.sql}             # the contract + row-level security
.github/workflows/refresh.yml             # daily agent refresh — scaffold only, not activated
agents/newsroom/{clients,scout,judge,japan,news}.py
web/vercel.json                           # framework: nextjs
web/src/app/{page,videos,news,japan,catdle,quiz,legends,sounds,breeds,
             cat-years,can-cats-eat,body-language}/page.tsx
web/src/app/{sitemap,robots}.ts           # SEO
web/src/components/{ContentCard,NewsCard,ArticleCard,CatdleBoard,QuizBoard,LegendCard,
                    PurrPlayer,BreedPicker,CatAgeCalculator,FoodChecker,BodyLanguageGuide,
                    AffiliateCard,Hero,Footer,ThemeToggle}.tsx
web/src/lib/{supabase,words,markdown,quiz,legends,breeds,catAge,foods,bodyLanguage,catImages,products}.ts
```

## Content & licensing rules

- **Embeds + licensed APIs only** — never scrape-and-rehost images/videos/article bodies. Link out
  for RSS; embed (don't download) video. Social embeds (YouTube/TikTok/Instagram/Pinterest) are
  keyless official widgets.
- **Japanese posts are recreated, not republished** — original English wording that cites + links the source.
- AI blurbs/titles/summaries are original wording, never copied source text.
- Breed/legend images are freely-licensed (PD/CC) Wikimedia photos with attribution.
