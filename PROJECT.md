# PROJECT.md — "NekoClub" · Minimal Local PoC

> Goal: the smallest thing that demonstrates the core features — **agents curate a cat feed (images + an embedded YouTube video), and recreate one Japanese cat post in English.** One source per type. No scheduling, no auth, no Docker, no deploy. Localhost only.

---

## 1. Features (what this PoC shows)

- 🐱 **Living Feed** — an auto-curated cat feed: photos from a single cat API + one embedded YouTube channel's videos, ordered by an AI "virality" score.
- 🧠 **AI Curator (the agents)** — `scout` fetches content, `judge` scores each item with Claude (virality, safe, family-friendly, rewritten title + blurb). The "self-curating" idea, proven small.
- 🇯🇵 **Japan Corner** — pulls one Japanese cat website, translates it, and Claude **rewrites it into an original English post** that cites + links the source (never verbatim). The differentiator.
- 🎮 **Catdle** — a daily cat-themed Wordle with a shareable emoji-grid result. Pure frontend, no DB.
- 🔍 **Langfuse tracing** — every Claude call traced (prompt, cost, latency, output) so you can debug scores and tune the Japan rewrite.

---

## 2. Stack

| Part | Choice | Notes |
|---|---|---|
| Agents | **Python 3.12 + uv** | Three scripts, run **by hand**. No scheduler. |
| LLM | **Anthropic SDK** — `claude-haiku-4-5` (scoring), `claude-sonnet-4-6` (translate + rewrite) + **Pydantic** | |
| Tracing | **Langfuse** (free cloud) | Wraps every Claude call. |
| Frontend | **Next.js 16** (App Router, TS) + **Tailwind** | |
| DB | **Supabase** (free cloud) | App on localhost; DB in Supabase. |
| Sources | **TheCatAPI** (images) · **one YouTube channel** (oEmbed) · **one JP website** (RSS) | One per type — keep it simple. |

---

## 3. Repo layout

```
nekoclub/
├── supabase/schema.sql
├── agents/                     # Python + uv
│   ├── pyproject.toml          # anthropic, pydantic, httpx, feedparser, supabase, langfuse, python-dotenv
│   ├── .env                    # SUPABASE_URL, SUPABASE_KEY, ANTHROPIC_API_KEY,
│   │                           #   LANGFUSE_PUBLIC_KEY, LANGFUSE_SECRET_KEY, LANGFUSE_HOST
│   └── newsroom/
│       ├── clients.py          # supabase + anthropic (Langfuse-wrapped)
│       ├── scout.py            # TheCatAPI images + 1 YouTube channel -> items
│       ├── judge.py            # score items -> item_scores
│       └── japan.py            # 1 JP site -> translate -> rewrite -> articles
└── web/
    └── src/
        ├── app/
        │   ├── page.tsx        # Living Feed
        │   ├── japan/page.tsx  # recreated JP post(s)
        │   └── catdle/page.tsx # daily game
        ├── components/         # ContentCard, ArticleCard, CatdleBoard
        └── lib/                # supabase.ts, words.ts (~25 words)
```

---

## 4. Data model (3 tables)

```sql
create table items (
  id bigint generated always as identity primary key,
  source text not null,            -- thecatapi | youtube
  external_id text not null,
  title text not null,
  url text not null,               -- image url or watch url
  thumbnail text,
  media_type text,                 -- image | video
  embed_html text,                 -- oEmbed iframe for the video
  created_at timestamptz default now(),
  unique (source, external_id)
);

create table item_scores (
  item_id bigint primary key references items on delete cascade,
  viral_potential int, family_friendly boolean,
  ai_title text, ai_blurb text, safe boolean,
  scored_at timestamptz default now()
);

create table articles (              -- recreated Japanese post
  id bigint generated always as identity primary key,
  slug text unique not null,
  title text not null,
  body_md text not null,             -- ORIGINAL English, not a verbatim translation
  source_url text not null,          -- cited + linked
  created_at timestamptz default now()
);
```

Catdle uses no DB (words live in `web/src/lib/words.ts`).

---

## 5. The agents (run by hand, in order)

**scout.py**
- **Images:** `GET https://api.thecatapi.com/v1/images/search?limit=15` (free, no key needed) → each result becomes an `item` (`source='thecatapi'`, `media_type='image'`, `url`=image url, `external_id`=id).
- **Video (the embed demo):** read one cat channel's YouTube RSS (`https://www.youtube.com/feeds/videos.xml?channel_id=<ID>`, e.g. mugumogu/Maru), then call **YouTube oEmbed** (`https://www.youtube.com/oembed?url=<videoUrl>&format=json`) → store the `<iframe>` in `embed_html` (`source='youtube'`, `media_type='video'`).
- Dedupe on `(source, external_id)`; insert into `items`. ~15–20 rows is plenty.

**judge.py**
- Select `items` with no `item_scores` row. One Haiku call each → Pydantic JSON: `viral_potential` 0–100, `family_friendly`, `ai_title` (≤8 words), `ai_blurb` (≤200 chars, **original wording**), `safe`. Insert `item_scores`.

**japan.py**
- Fetch the latest post from **one** Japanese cat site (e.g. the mugumogu blog RSS).
- Sonnet call 1: **translate** to English (raw material, not published).
- Sonnet call 2: **rewrite** into an original short English post (summary + a little commentary), playful tone, **citing + linking `source_url`; never verbatim**. Insert into `articles`.

**Langfuse:** wrap the Anthropic client in `clients.py` (or `@observe()` the call functions) so every score / translate / rewrite is traced. Free keys from langfuse.com.

---

## 6. The pages

- **`/` Living Feed** — `items` + `item_scores`, filter `safe && family_friendly`, order by `viral_potential`. `ContentCard`: **video → inline embed** (`embed_html`), **image → `next/image`**.
- **`/japan`** — `articles` as cards (title, rewritten body, "Source →" link).
- **`/catdle`** — Wordle clone; day's word from `words.ts`; shareable emoji grid.

---

## 7. Build & run

```bash
# DB: free supabase.com project; run supabase/schema.sql in the SQL editor
# Keys: free Langfuse project (langfuse.com). TheCatAPI + YouTube oEmbed need no key.

cd agents && uv sync
uv run python -m newsroom.scout      # TheCatAPI images + 1 YouTube channel
uv run python -m newsroom.judge      # score with Claude
uv run python -m newsroom.japan      # translate + rewrite one JP post

cd ../web && pnpm install && pnpm dev  # http://localhost:3000
```

Build order: schema → scout → judge → **Living Feed** → japan → **/japan** → Catdle.

---

## 8. Content rules

- Licensed/official sources only — image API, YouTube oEmbed (embed, don't download).
- Japanese post is **recreated, not republished** — original English, cite + link the source.
- `ai_blurb` is original wording, not copied source text.
- Parked for later: Pexels/more image sources, Reddit/News/KYM feeds, Meme Battle + voting, uploads/Cat of the Week, blog/Writer, Editor, scheduling, auth, Docker, Vercel deploy.

---

# Appendix — North-Star Vision & Roadmap (post-PoC)

> The PoC above stays minimal. This is where it can grow: from a cat *content* hub into **the home for cat people**. Build in phases — crucially, features that work with **zero users** come before features that need a crowd. (✨ = idea added beyond the original list.)

### Sequencing principle
Content, recommendations, wiki, and tools deliver value + revenue with no audience. Chat/forums look dead when empty and carry a heavy, non-passive **moderation + safety** burden. So: **pull an audience in with content & recs first; add live community last.**

### Phase 0 — PoC (now)
Living Feed · AI Curator (Scout + Judge) · Japan Corner · Catdle · Langfuse.

### Phase 0.5 — Shipped quick wins (built post-PoC)
- **News Desk** (`news` agent + `/news`): worldwide cat news, AI-summarised, wholesome only.
- **Cat tools & content** (no-DB, client): `/quiz` (trivia + personality), `/breeds` (breed picker + mini-wiki), `/legends` (myth, internet-famous, cartoon cats), `/sounds` (Web Audio purr generator), `/cat-years` (age calculator), `/can-cats-eat` (food safety checker), `/body-language` (behaviour decoder). High-intent SEO/GEO topics; decorative photos via fail-soft TheCatAPI.
- **Design**: warm light/dark theme toggle; gradient hero; SEO (per-page metadata, JSON-LD, sitemap/robots).
- **Post images**: `/japan` and `/news` cards now show a decorative cat photo on top (fail-soft `getCatImages`, no schema change).
- **Feed split + social embeds**: the Living Feed is split into `/` (photos + **Pinterest** pins) and `/videos` (YouTube + **TikTok** + **Instagram** embeds) by `media_type`; `scout` gained keyless TikTok-oEmbed (`TIKTOK_VIDEO_URLS`), Instagram blockquote (`INSTAGRAM_POST_URLS`, no Meta token), and Pinterest `embedPin` (`PINTEREST_PIN_URLS`) sources.
- **Quiz & legends polish**: `/quiz` randomises question order each play; `/legends` shows freely-licensed (PD/CC) Wikimedia photos on historical entries, emoji elsewhere.
- **Platform**: upgraded to **Next.js 16**; **live on Vercel** (https://nekoclub.vercel.app, public); a **scaffolded-but-inactive** GitHub Actions daily refresh. See `README.md` + `next_steps.md`.
- **Database migration (June 2026)**: Supabase (and its RLS) is **retired** — the owner lost free access. The DB is now a **committed SQLite file** (`web/data/nekoclub.db`, schema in `db/schema.sql`); agents write it locally, the web app reads it at build time (better-sqlite3), feed pages are statically prerendered, and publishing content = committing the refreshed db. Everything in this spec that says "Supabase" should be read as "the SQLite contract" — table/column names were preserved (plus new `items.author/permalink/width/height` and a `gif` media type).
- **Interactive refactor (June 2026)**: per the owner-imported brief `cat-aggregator-interactive-refactor-reference.md` — sticker×maximalist magenta/lime/navy design system (the dithered look is gone), masonry photo wall with credits, 13-egg easter-egg system + hidden `/litterbox` tracker, SFX (muted by default), Cat/Sleepy modes, cursor FX + mascot, sticker physics mode, `/gear` product shelf (22 items), JSON-LD/OG/share pass. Scout now also pulls Reddit (OAuth, fail-soft) and Giphy (keyed, fail-soft).
- **TODO (later)**: use the **responsive-craft** skill to make the website fully mobile- and tablet-friendly (responsive layouts, breakpoints, touch targets) across all tabs.
- **TODO (later — Phase 1b)**: make those post images *relevant* (not just decorative): add a nullable `image_url` to `articles`/`news` (a contract change) and have the `japan`/`news` agents pick a fitting, **license-safe** image (CatAPI or a CC source like Openverse — never the source article's own image). Cards prefer `image_url`, then fall back to the decorative photo, then text-only.
- **Placeholders** (not yet wired): affiliate product cards (dummy links + disclosure), social links, newsletter signup, sign-in. These mark where Phase 1–3 monetisation/identity will plug in.

### Phase 1 — Content & discovery (no users needed; SEO + affiliate revenue)
- **Blog** (Writer agent): care guides, breed deep-dives, news.
- **Breed wiki / encyclopedia**: programmatic pages with real data.
- ✨ **Cat tools**: name generator, cat-age calculator, purr/white-noise generator, **adoption finder** (Petfinder API). Cheap, sticky, shareable.

### Phase 2 — Recommendations (the money-maker)
- **Product recs** — affiliate (Chewy/Amazon): "best litter box for a big cat," etc.
- **Food recs** — by life stage / weight / allergies + comparison tool. ⚠️ Informational only — disclaimers, "ask your vet," no medical claims.
- ✨ **Deals/price-tracker agent** — posts "new & on sale this week."

### Phase 3 — Identity & personalization (the bridge)
- **Accounts + cat profiles** (breed, age, indoor/outdoor, photos).
- ✨ **AI Cat Concierge** — chat assistant that knows the user's cat, answers questions, recommends food/products, links threads. Ties content + recs + community together; very on-brand for an agent-built site.
- ✨ **Weekly personalized digest** — email tailored to each user's specific cat.
- Personalized rec engine driven by the cat profile.

### Phase 4 — Community (build last; needs a crowd + moderation)
- UGC photo/video feed + reactions; **Cat of the Week/Month** contests.
- **Q&A board** (with AI first-draft answers); topic **forums** (health, behavior, breeds, adoption).
- **Real-time chat rooms**.
- ✨ **Local groups + Lost & Found cat board** — genuinely useful, location-based, word-of-mouth driver.
- ✨ **Reputation**: points / badges / leaderboards (off-chain — no token).
- Requires an always-on **AI moderation agent** + user reporting + human escalation.

### Engagement / fun (layer in anytime)
Cat Bracket tournament · "Which cat are you?" quiz · Caption This · Meme Battle.

### Monetization layering
Affiliate (product/food recs) → display ads → **premium tier** (ad-free, advanced concierge, exclusive contests) → sponsored content → marketplace.

### Honest cautions
- **Chat/forums = non-passive.** Moderation + safety is an ongoing operational + legal cost. Don't ship it until there's a reason to.
- **Food/health = liability.** Keep recommendations informational, never prescriptive; always "consult your vet."
- **Cold-start.** Never launch with an empty community surface; seed with content and contests first.
