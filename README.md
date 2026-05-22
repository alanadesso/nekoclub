# NekoClub 🐱

A minimal, **localhost-only** proof-of-concept for an agent-curated cat site.

- **Python agents** fetch and score cat content into Supabase, summarise worldwide cat news, and recreate a Japanese cat post as an original English article.
- A **Next.js app** reads those rows and renders a curated feed, a news desk, a Japan Corner, and a daily cat word game.

The two halves share **only the Supabase schema** — there is no API between them.

| Surface | What it shows |
|---|---|
| **Photo Feed** (`/`) | Cat photos (TheCatAPI) + embedded Pinterest pins, scored by AI for virality, safety, and family-friendliness. |
| **Videos** (`/videos`) | Embedded YouTube + TikTok + Instagram cat clips, same AI scoring. (The Living Feed is split from `/` by `media_type`.) |
| **News Desk** (`/news`) | Worldwide cat news (Google News), summarised by AI into original briefs — wholesome stories only, always linking the source. Each card shows a decorative cat photo (TheCatAPI, fail-soft). |
| **Japan Corner** (`/japan`) | One Japanese cat blog post, recreated as an original English write-up that credits + links the source (never a verbatim translation). Each article shows a decorative cat photo (TheCatAPI, fail-soft). |
| **Breed Picker** (`/breeds`) | Browse all cat breeds (mini-wiki with freely-licensed Wikimedia photos); answer 3 questions to rank them to your lifestyle. + placeholder affiliate gear. No database. |
| **Cat Age Calculator** (`/cat-years`) | Convert cat years → human years and show the life stage (kitten → geriatric). No database. |
| **Can Cats Eat This?** (`/can-cats-eat`) | Search a food to see if it's safe, caution, or toxic for cats — not vet advice. No database. |
| **Body Language Decoder** (`/body-language`) | What a cat's tail, ears, eyes, posture, and sounds mean. No database. |
| **Legends & Culture** (`/legends`) | Cat myth, internet-famous cats, record-holders, the *Cats* musical, and cartoon icons. Historical entries show freely-licensed (PD/CC) Wikimedia photos; copyrighted ones stay emoji. No database. |
| **Cat Sounds** (`/sounds`) | A purr/meow/chirp/trill generator synthesised live with the Web Audio API. No database. |
| **Cat Quiz** (`/quiz`) | Trivia + a "which cat are you?" personality quiz, both shareable — questions are randomised each play. No database. |
| **Catdle** (`/catdle`) | A daily 5-letter cat-themed Wordle with a shareable emoji grid. No database. |
| **Langfuse** | Every LLM call (scoring, translate, rewrite, news) is traced. |

The site has a **warm light/dark theme toggle** (header, top-right). Affiliate links and the
social/newsletter/sign-in items are **placeholders** for now.

---

## Prerequisites

- **uv** (Python 3.12 toolchain) — `curl -LsSf https://astral.sh/uv/install.sh | sh`
- **Node 20+** with **pnpm** — `corepack enable && corepack prepare pnpm@latest --activate`
- Free accounts: **Supabase** and **Langfuse**, plus **Adesso AI Hub** access (base URL + API key) for the LLM calls.
  TheCatAPI and YouTube need no key.

## 1. Database

1. Create a free project at [supabase.com](https://supabase.com).
2. Open the project's **SQL Editor** and run the contents of [`supabase/schema.sql`](supabase/schema.sql).
   This creates `items`, `item_scores`, `articles`, and `news`.

## 2. Configure secrets

There is **one** secrets file at the repo root, `.env` (gitignored), shared by both
halves — the agents load it directly, and the web app loads it in `next.config.ts`.

```bash
cp .env.example .env   # then fill in the blanks
```

| Variable | Where to find it |
|---|---|
| `SUPABASE_URL` | Supabase → Settings → API → Project URL |
| `SUPABASE_SERVICE_KEY` | same page → **service_role** key (agents write) |
| `SUPABASE_ANON_KEY` | same page → **anon** key (web reads) |
| `AIHUB_BASE_URL`, `AIHUB_API_KEY`, `AIHUB_MODEL` | your Adesso AI Hub access (OpenAI-compatible endpoint) |
| `LANGFUSE_PUBLIC_KEY`, `LANGFUSE_SECRET_KEY`, `LANGFUSE_HOST` | cloud.langfuse.com → project settings |

## 3. Run the agents (manually, in order — there is no scheduler)

From the repo root, the `Makefile` wraps everything:

```bash
make setup     # uv sync + pnpm install
make agents    # runs scout -> judge -> japan -> news, in order
make web       # Next.js dev server at http://localhost:3000
# or individually: make scout | make judge | make japan | make news | make lint
```

Equivalently, by hand:

```bash
cd agents && uv sync
uv run python -m newsroom.scout   # TheCatAPI images + 1 YouTube channel -> items
uv run python -m newsroom.judge   # score items -> item_scores
uv run python -m newsroom.japan   # recreate 1 Japanese post -> articles
uv run python -m newsroom.news    # summarise worldwide cat news -> news
```

Each agent is idempotent (safe to re-run) and fails soft (one bad feed won't abort the run).
Lint with `make lint`.

## 4. Run the web app

```bash
make web          # (or: cd web && pnpm install && pnpm dev)
```

You should see a scored cat feed with embedded YouTube videos at `/`, wholesome cat
news at `/news`, one original English post linking its Japanese source at `/japan`,
and a playable game at `/catdle`. LLM calls appear as traces in your Langfuse dashboard.

---

## Repo structure

```
Makefile                                  # make agents / scout / judge / japan / news / web
steps.md                                  # go-live runbook (RLS apply, Vercel deploy, cron)
supabase/schema.sql                       # the contract (items, item_scores, articles, news)
supabase/{rls.sql,RLS.md}                 # row-level security (apply before any deploy)
.github/workflows/refresh.yml             # daily agent refresh — SCAFFOLD ONLY, not activated
agents/newsroom/{clients,scout,judge,japan,news}.py
web/src/app/{page,videos,news,japan,catdle,quiz,legends,sounds,breeds,
             cat-years,can-cats-eat,body-language}/page.tsx
web/src/app/{sitemap,robots}.ts           # SEO
web/src/components/{ContentCard,NewsCard,ArticleCard,CatdleBoard,QuizBoard,LegendCard,
                    PurrPlayer,BreedPicker,CatAgeCalculator,FoodChecker,BodyLanguageGuide,
                    AffiliateCard,Hero,Footer,ThemeToggle}.tsx
web/src/lib/{supabase,words,markdown,quiz,legends,breeds,catAge,foods,bodyLanguage,catImages}.ts
```

## Content & licensing rules

- **Embeds + licensed APIs only** — never scrape-and-rehost images/videos/article bodies. Link out for RSS; embed (don't download) video.
- **Japanese posts are recreated, not republished** — original English wording that cites and links the source.
- AI blurbs and titles are original wording, never copied source text.

## Configuration knobs

- Default YouTube channel: `"I am Maru."` — override with `YOUTUBE_CHANNEL_ID` in `.env`.
- Default Japanese feed: the `猫だらけ` blog — override with `JAPAN_RSS_URL` in `.env`.
- Default news source: Google News search for "cats" — override with `NEWS_RSS_URL` in `.env`.
- Cat **TikTok** embeds: set `TIKTOK_VIDEO_URLS` (comma-separated video URLs) in `.env`; defaults to one @orange.cat899 video. They appear on `/videos`.
- Cat **Instagram** embeds: set `INSTAGRAM_POST_URLS` (comma-separated post/reel URLs) in `.env`; defaults to one @nala_cat post. Keyless (we build the embed blockquote; no Meta token). Also on `/videos`.
- Cat **Pinterest** pins: set `PINTEREST_PIN_URLS` (comma-separated pin URLs) in `.env`; defaults to one cat pin. Keyless `embedPin` widget (`pinit.js`). Pins are images, so they appear on the **Photo Feed** (`/`).
- LLM via **Adesso AI Hub** (LangChain `ChatOpenAI`). Model set by `AIHUB_MODEL`; optional `AIHUB_MODEL_SCORING` / `AIHUB_MODEL_WRITER` to use different models for scoring vs. writing.

## Going live

To put NekoClub online, follow [`steps.md`](steps.md): **apply Supabase RLS** (`supabase/rls.sql`) → **deploy the web app to Vercel** (private first) → optionally **activate the daily refresh** (the `.github/workflows/refresh.yml` schedule is committed but commented out). The agents still run by hand locally; auth and Docker remain out of scope.
