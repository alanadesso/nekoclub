# Next steps — the NekoClub roadmap

NekoClub is **live** at [https://nekoclub.vercel.app](https://nekoclub.vercel.app) (Next.js 16
on Vercel, public; DB = **committed SQLite** at `web/data/nekoclub.db` since June 2026 —
Supabase retired). This file is the single source of truth for what to build next.

---

## Done (June 2026) — interactive refactor + SQLite migration

One branch delivered (see CLAUDE.md "Interactive refactor + SQLite migration" for the
authoritative inventory): Supabase → committed SQLite (static feeds; the refresh workflow now
commits the db); scout gained Reddit/Giphy/multi-YouTube/3×TheCatAPI with author credits; the
dither look was replaced by the sticker×maximalist magenta/lime/navy design system; masonry
photo wall; 13-egg easter-egg system + hidden `/litterbox` tracker; SFX (muted default) +
Cat/Sleepy modes + CursorFx + Mascot + sticker physics; `/gear` (22 products) + RelatedGear
strips; JSON-LD/OG SEO pass + ShareButtons.

### Owner TODO from that wave
- **Delete `SUPABASE_URL`/`SUPABASE_ANON_KEY` from Vercel** (obsolete).
- **Create a free Reddit script app** (reddit.com/prefs/apps) and set
  `REDDIT_CLIENT_ID`/`REDDIT_CLIENT_SECRET` in `.env` — keyless Reddit access is blocked, so
  the reddit feed source skips until then.
- **Optional: `GIPHY_API_KEY`** (developers.giphy.com) to enable the GIF source.
- **AI Hub default model**: `gpt-oss-120b-sovereign` upstream was down 2026-06-10; seeding used
  `AIHUB_MODEL=gpt-4.1-mini`. Re-check the default or set `AIHUB_MODEL_SCORING` permanently.

> **Sequencing principle:** content, tools, wordplay, recommendations, the link directory and SEO
> all deliver value (and revenue) with **zero users** — do these first. Identity / personalization
> next. **Community last** (it carries an ongoing moderation + safety cost). Research backing for
> several sections lives in [`docs/`](docs/).

---

## Done (May 2026)

Wave A/B/C/D shipped — see the **"Wave A/B/C/D"** section of [`CLAUDE.md`](CLAUDE.md) for the
authoritative inventory (`/tools` hub + 7 sub-tools, `/names`, `/plants`, `/coats`, `/zodiac`,
`/breeds`, `/culture` hub + 9 sub-pages, `/brands` showcase, `/links` directory, `/disclosure`,
plus the Ask-the-AI pattern on `/can-cats-eat`). Don't re-list it here.

---

## Quick wins (this week)

All ✅ shipped in the May 2026 push. Sections below describe what landed.

- ✅ **Nav discoverability fix.** Footer gained an "Explore" sitemap column; Hero added a third
  CTA (Catdle); home page added a "Browse the rest of NekoClub" card grid; `/cat-years` added
  to header.
- ✅ **Games hub (`/games`) + nav grouping.** New `/games` page lists Catdle, Quiz, Random plus
  three "coming soon" placeholders. `Games ▸` promoted to the top-bar menu group.
- ✅ **Random content page (`/random`).** Force-dynamic page that spins across 6 categories
  (brands, legends, breeds, idioms, big cats, holidays) and renders the picked item.
- ✅ **Top-bar menus.** `Games ▸ · Quiz · Brands` promoted to the front of the nav alongside the
  feed routes. `Random 🎲` added as a discovery link. Flat `Catdle` removed from the top bar
  (now reached via Games hub).
- ✅ **Spotify cat playlist embed on `/culture/music`.** Iframe wired at the top of the page
  with an owner-swappable `SPOTIFY_PLAYLIST_ID` constant.
- ✅ **`http://localhost:3000` → env-driven `NEXT_PUBLIC_SITE_URL`.** `layout.tsx`, `sitemap.ts`,
  `robots.ts` all read from the env var (defaults to localhost for `make web`). Set in Vercel
  to the production origin.

### Owner TODO — public-grade basics that still need you

- **Set `NEXT_PUBLIC_SITE_URL` in Vercel** to `https://nekoclub.vercel.app` (or your custom
  domain) so the deployed metadata, sitemap and robots resolve correctly.
- **Pick a custom domain** if you want one (`nekoclub.com`, `neko.club`, etc.). Once chosen,
  add it in Vercel → Domains, then update `NEXT_PUBLIC_SITE_URL` to match.
- **Submit `/sitemap.xml` to Google Search Console** (and Bing Webmaster Tools) once the env
  var is set.
- **Pick a privacy-friendly analytics tool** — Plausible or Umami both work well on Vercel; or
  Vercel's built-in Web Analytics if you'd rather stay in-platform.
- **Curate the Spotify playlist** — replace `SPOTIFY_PLAYLIST_ID` in
  `web/src/app/culture/music/page.tsx` with a hand-picked NekoClub playlist ID (currently
  pointing at Spotify's editorial "Songs for Cats" as a placeholder).

---

## Content routes (next)

Same shape as `/legends` / `/links` — link-out only, original blurbs, fail-soft data files.

- **`/memes` — cat memes & jokes.** Nyan Cat lore, Grumpy Cat, "I can has cheezburger", LOLcats
  history; plus a rotating set of cat jokes/puns. Guardrail: **no copyrighted memes rehosted** —
  link out to Know Your Meme for the iconic ones, freely-licensed images only where embedding
  makes sense, write original explanatory blurbs. Jokes original or clearly public-domain.
  *Files:* new `lib/memes.ts` + `lib/catJokes.ts`, new `app/memes/page.tsx`.

- **`/charities` — cat charity directory.** Link-out directory of reputable cat charities (Alley
  Cat Allies, Best Friends Animal Society, International Cat Care, regional rescues, TNR
  networks). Same shape as `/links` — badge per scope: global / regional / TNR / sanctuary.
  *Files:* new `lib/charities.ts`, new `app/charities/page.tsx`.

- **Expand `/brands` to 75–100 entries.** Under-represented today: pet insurance, vet
  telehealth, cat-specific photographers, automatic feeders, smart litter boxes, cat furniture
  makers, art prints / etsy stores, subscription boxes, training apps, raw-food brands.
  *Files:* `web/src/lib/brands.ts`. Research artifact:
  `docs/compass_artifact_wf-ba5d9a5f-…_text_markdown.md`.

- **Expand `/links` to 100+.** Already 67 entries. Owner explicitly asked for more — across
  communities, blogs, YouTube channels, podcasts, breed clubs, science/research bodies.
  *Files:* `web/src/lib/catLinks.ts`.

- **Apply real affiliate tags.** `/brands` cards currently link to clean retailer URLs. Add CJ
  for PUMA, Awin for CAT Footwear, Rakuten for Catbird, Amazon Associates for the rest.
  *Files:* `web/src/lib/brands.ts` + `web/src/lib/products.ts`.

---

## AI expansion — Ask-the-AI across checkers

`/can-cats-eat` already has the pattern (Adesso AI Hub + Wikimedia/Pexels image lookup,
Langfuse-traced, in-memory cache, rate-limited — see `lib/aiFoodCheck.ts` +
`app/api/food-check/route.ts`). Replicate the same shape where unknown queries are plausible:

- **`/plants`** — "is this plant safe for cats?" lookup for items not in `lib/plants.ts`.
- **`/breeds`** — "describe this breed" / "what breed is closest to…" for freeform input.
- **`/names`** — "suggest names matching this vibe" generator.
- **`/body-language`** — "decode this behaviour" freeform input.
- **`/coats`** — "identify this pattern" (works best with the photo analyser below).

Each tool: a tiny `lib/ai<Topic>Check.ts` + `app/api/<topic>-check/route.ts` mirroring food-check;
share the rate-limit + cache plumbing.

**Suggested order:** `/plants` (highest-stakes, same shape as food) → `/names` → `/breeds` →
`/body-language` → `/coats`.

---

## New tools

- **`/analyze` — photo upload analyser.** User uploads a cat photo; gets dominant coat
  colour/pattern, closest breed guess, ballpark age, visible special-needs hints
  (heterochromia, polydactyly, blue/deaf white-cat correlation). Needs a vision-capable model —
  **check whether Adesso AI Hub serves one** (and route via the same `clients.py`/AI Hub
  pattern). Privacy: process in-memory only, never store the upload server-side, disclose
  prominently. **Run a spike first** to confirm AI Hub vision support + acceptable latency/cost
  before building.
  *Files:* new `app/analyze/page.tsx`, `lib/aiPhotoAnalyse.ts`, `app/api/analyse-cat/route.ts`.

- **Lost-cat helper.** ⚠️ *Two readings — owner to pick one:*
  - **(a) Lost-cat poster generator** (recommended): form (cat name, photo upload, area,
    contact, reward) → printable PDF/PNG poster + a checklist of where to post (microchip
    registry, local Facebook groups, PetFBI, ASPCA tools). Directly useful to visitors, strong
    SEO target.
  - **(b) Find-more-cat-ads sourcing tool:** an internal page that helps the owner discover
    more cat brands/products to add to `/brands`. Not user-facing.
  *Files (if a):* new `app/lost-cat/page.tsx`, `lib/lostCatChecklist.ts`, optionally a
  `LostCatPosterGenerator.tsx` client component.

- **Click-sound (opt-in).** Short, friendly meow on click — purely decorative. Must be **off by
  default** with a global toggle in `localStorage` (alongside the theme toggle in the header),
  rate-limited (one sound per ~500ms, no sound on keyboard focus, no sound on form inputs),
  tiny WAV/OGG in `public/sounds/` or synthesised via Web Audio like `PurrPlayer` already does.
  *Files:* new `web/src/components/ClickSoundProvider.tsx`, wire from `app/layout.tsx`, extend
  `ThemeToggle` or add a sibling `SoundToggle`.

---

## E. Content engine — blog + SEO/GEO

Use the installed `.agents/skills` SEO toolkit (keyword-research, seo-content-writer,
internal-linking, geo-content-optimizer).

- **Blog / Writer agent** — original care guides, breed deep-dives, "best of" listicles, news
  explainers.
- **Programmatic breed encyclopedia** — expand well beyond the current 10 breeds with real data
  + free Commons photos.
- Add **FAQ / HowTo / Article schema** to rich-result pages for AI-citation readiness.

## F. More aggregation & embeds

- More YouTube channels + curated TikTok / Instagram / Pinterest; **Reddit** cat subs (r/cats,
  r/CatsStandingUpStraight); **shelter livestreams**. Expand news with categories
  (science, rescue, viral) + more sources.
- **Agent-picked *relevant* post images** — add a nullable `image_url` to `articles` / `news`
  (**a schema/contract change — call it out**) so the agents attach a fitting licensed image
  instead of the current decorative random photo.

## G. Engagement & fun  *(light, low-moderation)*

- **Cat of the Week/Month**, photo submissions + voting, **Caption This**, **Meme Battle**, a
  **Cat Bracket** tournament. More games: daily cat-trivia **streak**, cat memory-match,
  cat-themed 2048.
- **Shareable "loud-moment" generators** (per `docs/` creative briefs): a which-cat-are-you
  card, a cat-name reveal, a "Wrapped"-style yearly card — engineered to be screenshotted to
  TikTok / Reels.

## H. Identity & personalization

User accounts + **cat profiles** (breed, age, photos) · an **AI Cat Concierge** chat that knows
the user's cat · a weekly **personalized email digest** / real **newsletter** (Resend or
Buttondown) + site RSS.

## I. Community  *(build LAST — needs a crowd + moderation; see [`docs/`](docs/))*

Q&A board (with AI first-draft answers) · topic forums (health / behaviour / breeds) · **Lost &
Found** + local groups · reputation / badges. ⚠️ **Honest caution from the research:** forums
are **non-passive** — expect 18–36 months of hands-on moderation, and forum RPMs run ~1/5–1/10
of blog RPMs. Seed with content first; never launch an empty community surface.

## J. Brand, design & virality  *(see [`docs/`](docs/) briefs)*

A distinctive, Gen-Z-native visual identity + a mascot · one or two intentional "loud",
screenshot-able moments amid a calm shell · an **OG-image generator** for shareables · a
**social cross-post agent** that produces native 9:16 clips for TikTok / Reels / Shorts (no
watermarks) using Collab / duet mechanics.

## K. Platform & technical hardening

i18n (DE / FR for Switzerland) · PWA / installable · accessibility + Core Web Vitals · error
monitoring · a small test suite · CI checks · **activate the daily cron** (add agent-side
secrets to GitHub Actions, uncomment the `schedule:` block in `.github/workflows/refresh.yml`).

---

## Monetization layering (sequence)

Affiliate (cat brands + product/food recs) → display ads → **premium tier** (ad-free, advanced
concierge, exclusive contests) → sponsored content → marketplace.

---

## Guardrails (non-negotiable)

Embeds + licensed/CC content only (never scrape-and-rehost) · Japanese posts recreated, not
republished · no service key client-side · fail-soft everywhere · RLS stays on while public ·
health/food content is **informational only**, never prescriptive ("ask your vet") ·
**no copyrighted characters / sprites** (Nyan Cat included) · **no animated cursor trails or
kitschy easter eggs**.

---

## Open questions for owner

Resolve before building the relevant section.

1. **Lost-cat helper scope** — poster generator (a) or sourcing tool (b)? Recommendation: (a).
2. **Sequencing model** — keep the wave A–K taxonomy below as the strategic frame, or fully flatten
   into a single dated backlog? Current file keeps both (quick wins + waves).
3. **Monetization timing** — apply real affiliate tags now (`/brands`) or wait until traffic
   justifies the negotiation overhead with each network (CJ, Awin, Rakuten)?
4. **Custom domain** — pick one before doing the `metadataBase` swap, or do the swap now with
   the `nekoclub.vercel.app` URL and revisit later?
