# NekoClub 🐱

A minimal, **localhost-only** proof-of-concept for an agent-curated cat site.

- **Python agents** fetch and score cat content into Supabase, and recreate a Japanese cat post as an original English article.
- A **Next.js app** reads those rows and renders a curated feed, a Japan Corner, and a daily cat word game.

The two halves share **only the Supabase schema** — there is no API between them.

| Surface | What it shows |
|---|---|
| **Living Feed** (`/`) | Cat photos (TheCatAPI) + an embedded YouTube video, scored by AI for virality, safety, and family-friendliness. |
| **Japan Corner** (`/japan`) | One Japanese cat blog post, recreated as an original English write-up that credits + links the source (never a verbatim translation). |
| **Catdle** (`/catdle`) | A daily 5-letter cat-themed Wordle with a shareable emoji grid. No database. |
| **Langfuse** | Every Claude call (scoring, translate, rewrite) is traced. |

---

## Prerequisites

- **uv** (Python 3.12 toolchain) — `curl -LsSf https://astral.sh/uv/install.sh | sh`
- **Node 20+** with **pnpm** — `corepack enable && corepack prepare pnpm@latest --activate`
- Free accounts: **Supabase**, **Anthropic** (API key with a little credit), **Langfuse**.
  TheCatAPI and YouTube need no key.

## 1. Database

1. Create a free project at [supabase.com](https://supabase.com).
2. Open the project's **SQL Editor** and run the contents of [`supabase/schema.sql`](supabase/schema.sql).
   This creates `items`, `item_scores`, and `articles`.

## 2. Configure secrets

Copy the example files and fill them in (all three are gitignored):

```bash
cp .env.example .env                       # optional: your master notes copy
cp agents/.env.example agents/.env         # read by the Python agents
cp web/.env.local.example web/.env.local   # read by the Next.js app
```

| File | Keys | Where to find them |
|---|---|---|
| `agents/.env` | `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, `ANTHROPIC_API_KEY`, `LANGFUSE_PUBLIC_KEY`, `LANGFUSE_SECRET_KEY`, `LANGFUSE_HOST` | Supabase → Settings → API (use the **service_role** key); console.anthropic.com; cloud.langfuse.com |
| `web/.env.local` | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Settings → API (use the **anon** key) |

## 3. Run the agents (manually, in order — there is no scheduler)

```bash
cd agents
uv sync
uv run python -m newsroom.scout   # TheCatAPI images + 1 YouTube channel -> items
uv run python -m newsroom.judge   # score items with Claude Haiku -> item_scores
uv run python -m newsroom.japan   # recreate 1 Japanese post with Claude Sonnet -> articles
```

Each agent is idempotent (safe to re-run) and fails soft (one bad feed won't abort the run).
Lint with `uv run ruff check . && uv run ruff format .`.

## 4. Run the web app

```bash
cd web
pnpm install
pnpm dev          # http://localhost:3000
```

You should see a scored cat feed with at least one embedded YouTube video at `/`,
one original English post linking its Japanese source at `/japan`, and a playable
game at `/catdle`. Claude calls appear as traces in your Langfuse dashboard.

---

## Repo structure

```
supabase/schema.sql                       # the contract (items, item_scores, articles)
agents/newsroom/{clients,scout,judge,japan}.py
web/src/app/{page,japan/page,catdle/page}.tsx
web/src/components/{ContentCard,ArticleCard,CatdleBoard}.tsx
web/src/lib/{supabase.ts,words.ts}
```

## Content & licensing rules

- **Embeds + licensed APIs only** — never scrape-and-rehost images/videos/article bodies. Link out for RSS; embed (don't download) video.
- **Japanese posts are recreated, not republished** — original English wording that cites and links the source.
- AI blurbs and titles are original wording, never copied source text.

## Configuration knobs

- Default YouTube channel: `"I am Maru."` — override with `YOUTUBE_CHANNEL_ID` in `agents/.env`.
- Default Japanese feed: the `猫だらけ` blog — override with `JAPAN_RSS_URL` in `agents/.env`.
- Models (per spec, do not substitute): `claude-haiku-4-5` for scoring, `claude-sonnet-4-6` for translate/rewrite.

This is a PoC. Auth, scheduling, Docker, and deploy are intentionally out of scope.
