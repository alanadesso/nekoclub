# NekoClub marketing plan

*Drafted 2026-06-11 (Wave 5). Companion docs: [`owner-actions.md`](owner-actions.md) (human
to-dos), [`affiliate-strategy.md`](affiliate-strategy.md) (revenue mechanics, written by Wave 4).
North star (CLAUDE.md): aggregate + engage → passive income via affiliate, SEO, and viral reach.*

## What we're marketing

A cat content hub with an unusual, honest angle: **AI agents curate it** — scout fetches from
licensed APIs, a judge scores for wholesomeness/virality, and writer agents produce original
news summaries and recreated Japanese posts. That transparency (the `/about` page) is itself
the story for both humans and AI engines. The site's assets, by marketing job:

| Job | Asset |
|---|---|
| Search traffic (pillar) | `/breeds` A–Z encyclopedia (65 static breed pages) |
| Search traffic (long-tail) | `/can-cats-eat` (34+ foods), `/plants` (69 toxicity entries), `/cat-years`, `/tools/*` calculators |
| Repeat visits | daily-refreshed photo wall + `/news`, Catdle daily word |
| Share loops | Catdle results, `/litterbox` egg-hunt progress (ShareButtons built in) |
| Conversion | `/gear` + `RelatedGear` strips (affiliate, env-gated) |

## 1) Organic SEO

- **Pillar cluster: breeds.** Each breed page targets "«breed» cat" + "«breed» personality/
  lifespan/grooming". Internal links: breed page → RelatedGear (conversion), → `/cat-years` and
  `/tools/*` (engagement), ← `/breeds` hub, ← search index. The hub's ItemList JSON-LD is in.
- **Long-tail moat: safety queries.** "can cats eat «food»" and "is «plant» toxic to cats" are
  high-intent, evergreen, and we have 100+ entries with original wording, real Commons photos
  and an FAQPage schema. These pages should each answer the question in the first sentence
  (featured-snippet shape).
- **Linkable assets:** the calculators (`/cat-years`, `/tools/food-cost`, `/tools/kitten-growth`,
  `/tools/pregnancy`) are the pages other sites actually link to. Mention them in every
  distribution post where relevant.
- **Internal-linking rules:** every guide page links ≥1 sibling guide + 1 tool + (where natural)
  1 gear item; the wall and news pages link to guides via the nav groups. No orphans — the ⌘K
  search index is the completeness checklist.
- **Title/description patterns:** `«Primary query» — NekoClub` titles ≤60 chars; descriptions
  answer the query, not tease it. Never fabricate review/price data in JSON-LD (CLAUDE.md rule).

## 2) GEO — being citable by AI engines

Already in place after the waves: `/about` transparency (who/how/why — E-E-A-T), JSON-LD
(WebSite, Organization, ItemList, FAQPage, AboutPage), `/feed.xml` RSS, sitemap/robots, and a
strict original-wording policy (we never rehost third-party text). That combination is what
AI answer engines need to attribute: identifiable publisher + structured data + crawlable
original content. Next adds (backlog): `Article` schema on `/japan` posts, `Dataset`-style
summaries for the toxicity tables, and consistent `sameAs` once social accounts exist.

## 3) Viral / social (Reddit + X first)

- **Why these two:** zero production cost (we post what the site already makes daily), and cat
  content is native to both. Instagram later (needs visual packaging effort).
- **Built-in share loops:** Catdle's Wordle-style emoji-grid share (daily ritual) and the
  litter-box "X/13 secrets found" share (curiosity hook). Both ship with ShareButtons — the
  marketing job is just to seed them.
- **Cadence (once the refresh cron is on):** the cron gives a daily "new content" beat — 1 X
  post/day (best wall item or news story, linking out), 2–3 Reddit posts/week (no more —
  see self-promo rules below).
- **Formats:** X = single image/news hook + link; Reddit = the *story* ("an AI curates this
  cat site, here's how" / "I made a Wordle for cat words") rather than bare links.

## 4) Distribution

- **Subreddits:** r/SideProject, r/InternetIsBeautiful, r/webdev ("Show"-style posts on the
  agent-curation architecture — the honest technical angle performs there); r/cats, r/catpictures
  only via genuinely useful comments/answers (e.g. the toxicity checkers when relevant) — most
  cat subs ban self-promo; **read each sub's rules first, never drop bare links.**
- **The egg hunt as a hook:** "this cat site has 13 hidden easter eggs" is the most shareable
  single fact about NekoClub — lead with it in Show-style posts.
- **Directories/reciprocal:** the site's own `/links` page (67 vetted cat sites) is an outreach
  list — many run link pages of their own; a short, personal "we listed you" note earns
  reciprocal listings. Submit to web directories (AlternativeTo-style maker lists, cat-niche
  blogrolls).
- **Hacker News:** one well-timed Show HN about the agent pipeline + committed-SQLite
  architecture; engineering-honest tone, no growth-speak.

## 5) Measurement

- **Vercel Analytics** (Wave 4 ships the component; owner enables in dashboard): watch the
  guide→gear click-through and Catdle repeat-visit rate — those two numbers decide where to
  invest next.
- **Google Search Console** (owner action): verify, submit `sitemap.xml`, then watch breed +
  food/plant query impressions weekly.
- **KPI targets (new-site realism):**
  - 30 days: ≥80 pages indexed, first non-branded impressions, ≥3 Reddit/X posts live.
  - 60 days: ≥300 impressions/day, first page-1 long-tail rankings (food/plant queries),
    ≥1 earned backlink.
  - 90 days: ≥30 clicks/day organic, Catdle daily returners visible in analytics, Amazon
    Associates application sent (traffic now justifies the 3-sales/180-day clock).
- **Cadence:** 15-minute weekly review (Search Console + Analytics), monthly content decision
  (double down on what ranks; the breed/food/plant libraries are all extensible).

## Dependencies on humans

Everything above that needs an account, secret, or dashboard toggle is tracked with exact
steps in [`docs/owner-actions.md`](owner-actions.md) — the cron secrets, social signups,
Analytics enable, Skimlinks/Amazon, and Search Console verification.
