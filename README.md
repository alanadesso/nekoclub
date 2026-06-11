# NekoClub 🐱

An agent-curated cat site. **Live: https://nekoclub.vercel.app**

- **Python agents** fetch and score cat content into a **committed SQLite database**, summarise worldwide cat news, and recreate a Japanese cat post as an original English article.
- A **Next.js 16 app** reads that database **at build time** and renders a kinetic, sticker-styled cat universe: a masonry photo wall, a news desk, a Japan Corner, games, tools, a gear shelf — plus a site-wide easter-egg hunt.

The two halves share **only the SQLite schema** ([`db/schema.sql`](db/schema.sql)) — there is no API between them. Content updates by committing a refreshed `web/data/nekoclub.db`, which triggers the Vercel rebuild.

| Surface | What it shows |
|---|---|
| **Photo Wall** (`/`) | Masonry feed of cat photos + GIFs (TheCatAPI, Reddit\*, Giphy\*, Pinterest pins), AI-scored for virality/safety, with author credits, boop-to-like hearts, kinetic dividers, and a draggable "sticker mode". |
| **Videos** (`/videos`) | Embedded YouTube + TikTok + Instagram cat clips, same AI scoring. |
| **News Desk** (`/news`) | Worldwide cat news (Google News), summarised by AI into original briefs — wholesome stories only, always linking the source. |
| **Japan Corner** (`/japan`) | One Japanese cat blog post, recreated as an original English write-up that credits + links the source (never a verbatim translation). |
| **Games** (`/games`, `/catdle`, `/quiz`, `/random`) | Daily cat Wordle with shareable emoji grid, trivia + personality quiz, random-cat-thing spinner. |
| **Tools** (`/tools`, `/breeds`, `/cat-years`, `/can-cats-eat`, `/body-language`, …) | Breed picker, age calculator, food-safety checker (+ AI lookup), body-language decoder, name generator, plant checker, and more. No database. |
| **Culture** (`/culture`, `/legends`, `/sounds`) | Cat idioms, famous cats, science, art, music, legends with freely-licensed Wikimedia photos, real + synthesised cat sounds. |
| **Gear & Brands** (`/gear`, `/brands`) | 22 curated real cat products + 32 brands — affiliate-style cards (`rel="sponsored nofollow"`, not yet monetised) with a [disclosure](/disclosure). |
| **🐾 Easter eggs** | 13 hidden surprises tracked in a secret "litter box" collection page. Try typing a certain cat sound… (sound is off by default; toggle in the header). |
| **Langfuse** | Every LLM call (scoring, translate, rewrite, news, food lookup) is traced. |

Magenta × lime × navy design system with light/dark (plus two unlockable modes), custom cat cursor
with a magnetic trailing paw-ring, scroll reveals, Web-Audio SFX (muted by default), and
reduced-motion fallbacks everywhere. See [`PROJECT.md`](PROJECT.md) for the spec and
[`next_steps.md`](next_steps.md) for what's next.

**Professionalization waves (2026-06-11, all shipped):** `/about` transparency page · multi-query
news agent · Wikimedia Commons images across the content libs · 65-breed A–Z encyclopedia with
per-breed pages · paginated `/archive` · grouped nav + ⌘K site search · litter-box discovery
timeline · `feed.xml` RSS · Vercel Analytics · env-gated Amazon/Skimlinks affiliate plumbing ·
53-test Playwright suite (desktop, reduced-motion and iPhone 12 mobile projects) + CI.
**Engagement wave (2026-06-11):** share menus with platform intent links on every card/tool ·
build-time OG images (site, per-breed, top routes) · license-verified Commons photos for 63/65
breeds + culture/tools gaps · official YouTube embeds (click-to-load `LiteEmbed`) on
screen/music/famous-cats pages · optional global boop counts (`/api/boop`, Upstash, fail-soft).
Activation switches that need a human are tracked in
[`docs/owner-actions.md`](docs/owner-actions.md); growth strategy lives in
[`docs/marketing-plan.md`](docs/marketing-plan.md) and
[`docs/affiliate-strategy.md`](docs/affiliate-strategy.md).

---

## Quickstart (local dev)

**Prerequisites:** **uv** (Python 3.12) · **Node 20+** with **pnpm** (`corepack enable`) · a free
**Langfuse** account + **Adesso AI Hub** access. TheCatAPI / YouTube / TikTok / Instagram /
Pinterest need no key. **No database service** — SQLite ships in the repo.

1. **Secrets** — `cp .env.example .env` and fill in `AIHUB_*` + `LANGFUSE_*` (one shared root
   `.env`, gitignored — see [Environment variables](#environment-variables)).
2. **Run** — from the repo root the `Makefile` wraps everything:
   ```bash
   make setup     # uv sync + pnpm install
   make agents    # scout -> judge -> japan -> news, in order (writes web/data/nekoclub.db)
   make web       # Next.js dev server at http://localhost:3000
   make lint      # ruff check + format (agents)
   make build     # production build (prerenders the feeds from the db)
   make test      # build + Playwright e2e suite, headless (same suite CI runs)
   # individual: make scout | judge | japan | news ; make db (init empty schema)
   # watch the tests run: cd web && pnpm test:e2e:ui   (or pnpm test:e2e:headed)
   ```
   Each agent is idempotent (safe to re-run) and fails soft (one bad feed won't abort the run).
3. **Publish content** — commit the refreshed `web/data/nekoclub.db` and push; Vercel rebuilds
   the static feeds. ⚠️ The `.db` is binary: never merge-resolve it — regenerate with the agents.

---

## Environment variables

One shared root **`.env`** (gitignored), read by the agents and by the web app
(`web/next.config.ts`). Copy [`.env.example`](.env.example) — content-source URLs ship with real
working defaults. **Never commit real values.**

| Variable | Sensitivity | Notes |
|---|---|---|
| `AIHUB_BASE_URL` / `AIHUB_API_KEY` / `AIHUB_MODEL` | key is **secret** | Adesso AI Hub (OpenAI-compatible); optional `AIHUB_MODEL_SCORING` / `AIHUB_MODEL_WRITER` overrides |
| `LANGFUSE_PUBLIC_KEY` / `LANGFUSE_SECRET_KEY` / `LANGFUSE_HOST` | secret key | tracing |
| `NEXT_PUBLIC_SITE_URL` | public | canonical origin for SEO/sitemap/JSON-LD (set in Vercel) |
| `REDDIT_CLIENT_ID` / `REDDIT_CLIENT_SECRET` | **secret**, optional | free Reddit "script" app ([create one](https://www.reddit.com/prefs/apps)); without them the reddit source skips gracefully (keyless access is blocked from most networks) |
| `GIPHY_API_KEY` | secret, optional | free Giphy key; unset = GIF source skipped |
| `PEXELS_API_KEY` | secret, optional | nicer photos in the `/can-cats-eat` AI lookup |
| `YOUTUBE_CHANNEL_IDS` (or legacy `YOUTUBE_CHANNEL_ID`) · `REDDIT_SUBS` · `JAPAN_RSS_URL` · `NEWS_RSS_URL` · `TIKTOK_VIDEO_URLS` · `INSTAGRAM_POST_URLS` · `PINTEREST_PIN_URLS` | public | content sources; real defaults baked in — edit to change |

**Where each goes:** local `.env` = the full set · **Vercel** = `NEXT_PUBLIC_SITE_URL` (+
`AIHUB_*`/`LANGFUSE_*`/`PEXELS_API_KEY` if you want the `/api/food-check` AI lookup live) ·
**GitHub Actions secrets** (for the cron) = the agent-side set. The old `SUPABASE_*` variables
are obsolete — **delete them from Vercel**.

---

## Database (SQLite, committed)

Supabase was retired in June 2026 (free access ended). The database is now a **plain SQLite file
committed at [`web/data/nekoclub.db`](web/data/nekoclub.db)**:

- **Agents write it** via [`agents/newsroom/db.py`](agents/newsroom/db.py) (idempotent upserts;
  the schema in [`db/schema.sql`](db/schema.sql) is applied automatically on connect).
- **The web app reads it at build time** via `better-sqlite3`
  ([`web/src/lib/db.ts`](web/src/lib/db.ts), read-only, fail-soft) — the feed pages are
  **statically prerendered**, so production never opens the db at request time.
- Tables: `items` (now with `author`/`permalink` credits + `width`/`height` for the masonry, and
  a `gif` media type), `item_scores`, `articles`, `news`.
- No RLS, no keys, no migrations service. Rollback/regenerate = delete the file and re-run
  `make agents`.

## Deployment (Vercel) — live

Deployed at **https://nekoclub.vercel.app** (public). **Root Directory:** `web`. **Framework:**
pinned in [`web/vercel.json`](web/vercel.json) (`{"framework":"nextjs"}`) — *gotcha:* without it,
the import detects `framework: null` and every route 404s. **Auto-deploys** from `main`; the
feeds rebuild from the committed db on every deploy.

## CI (Playwright e2e)

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs on every PR and push to `main`:
it builds the web app against the committed db and runs the Playwright suite (16 e2e tests in
[`web/e2e/`](web/e2e/) — feeds, tools, eggs, SEO, affiliate compliance, plus a reduced-motion
pass). Tests are **content-agnostic** (they assert shapes/counts, never exact titles) so the
daily db refresh can't break them. No AIHUB/LANGFUSE secrets are referenced (fork-safe). Run
locally with `make test`, or watch it work with `cd web && pnpm test:e2e:ui`.

## Daily content refresh (scaffolded, OFF)

[`.github/workflows/refresh.yml`](.github/workflows/refresh.yml) runs `scout → judge → japan →
news`, then **commits the refreshed `web/data/nekoclub.db` back to the branch** (that push is
what redeploys the site). It's **manual-only** (`workflow_dispatch`) until you uncomment the
`schedule:` cron. To enable: add the agent-side secrets under GitHub → Settings → Secrets →
Actions, test via *Run workflow*, then uncomment the cron.

**News multi-query (Wave 2b):** The `news` agent now searches across multiple queries
(`NEWS_QUERIES` env, default: `cats,kittens,cat rescue,cat adoption,cat science,cat health,cat cafe`).
Each query fetches up to `NEWS_LIMIT_PER_QUERY` (default 10) stories; total LLM calls are capped
at 30 per run. Duplicate stories (same `external_id` OR same normalised title) are skipped.
The web feed shows the latest 60 rows. To activate the scheduled cron, complete the GitHub Actions
secrets step in `docs/owner-actions.md`.

---

## Repo structure

```
Makefile                                  # make agents / scout / judge / japan / news / web / lint / db
db/schema.sql                             # the SQLite contract (items, item_scores, articles, news)
web/data/nekoclub.db                      # the committed database (binary — regenerate, never merge)
.github/workflows/refresh.yml             # daily agent refresh + db commit — scaffold only, OFF
agents/newsroom/{clients,db,scout,judge,japan,news}.py
web/vercel.json                           # framework: nextjs
web/src/app/<route>/page.tsx              # ~40 routes: feeds, games, tools, culture, gear, …
web/src/app/{sitemap,robots}.ts           # SEO
web/src/lib/{db,sfx,fx,eggs,mode,useReveal,products,…}.ts
web/src/components/                       # cards, games, tools widgets
web/src/components/fx/                    # FxCanvas, CursorFx, Mascot, StickerBoard, Reveal
web/src/components/eggs/                  # EggProvider, LitterBox
```

## Content & licensing rules

- **Embeds + licensed APIs only** — never scrape-and-rehost images/videos/article bodies. Link out
  for RSS; embed (don't download) video. Social embeds (YouTube/TikTok/Instagram/Pinterest) are
  keyless official widgets; Reddit/Giphy items carry author credit + a link to the source.
- **Japanese posts are recreated, not republished** — original English wording that cites + links the source.
- AI blurbs/titles/summaries are original wording, never copied source text.
- Breed/legend images are freely-licensed (PD/CC) Wikimedia photos with attribution.
- The fly-by easter egg is **original art** that links to the classic it tips its hat to — no
  copyrighted sprites or audio anywhere.
