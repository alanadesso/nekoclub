# Owner actions — what only a human can do

The wave automation (cloud agents working through Waves 2–5 on 2026-06-11) ships everything
**gated-off** when it hits one of these. Nothing here blocks the code from landing — each item
just flips a feature from "plumbed" to "live". Wave agents: keep this file current (mark items
done, add new ones) in your PRs.

## ✅ Done

- [x] **Re-authorize GitHub for claude.ai cloud agents** *(done 2026-06-11)* — was blocking all
  remote wave execution (`github_repo_access_denied`).

## 🔴 Pending — activation switches (cheap, do anytime)

- [ ] **GitHub Actions secrets for the daily content refresh** — blocks the news/content cron
  (Wave 2b ships the code; the `schedule:` in `.github/workflows/refresh.yml` stays commented
  until this is done).
  1. GitHub → `alanadesso/nekoclub` → Settings → Secrets and variables → Actions → New secret.
  2. Add: `AIHUB_BASE_URL`, `AIHUB_API_KEY`, `AIHUB_MODEL` (and optionally
     `LANGFUSE_PUBLIC_KEY`, `LANGFUSE_SECRET_KEY`, `LANGFUSE_HOST`) — same values as root `.env`.
  3. Actions tab → "Daily content refresh" → *Run workflow* once; confirm it commits a refreshed
     `web/data/nekoclub.db`.
  4. Uncomment the `schedule:` block in `.github/workflows/refresh.yml`, commit.
  5. *(Optional)* Tune `NEWS_QUERIES` and `NEWS_LIMIT_PER_QUERY` env vars in the workflow to
     adjust coverage vs. LLM cost (default: 7 queries × 10 stories, capped at 30 LLM calls).

- [ ] **Enable Vercel Web Analytics** *(Wave 4b ships `<Analytics />` — inert until enabled)* —
  Vercel dashboard → project `nekoclub` → Analytics → Enable. Cookieless, no consent banner needed.

## 🟠 Pending — signups (need a human identity)

- [ ] **Create social accounts** (X + Reddit + Instagram first) — blocks live footer social
  links. Wave 4a renders only non-null links from `web/src/lib/socials.ts` so the footer is
  clean until you fill in real hrefs. After signup, update `href` values in `socials.ts` and
  push a commit.

- [ ] **Skimlinks signup** *(Wave 4c ships the script, env-gated — no load until var is set)* —
  backstop affiliate monetisation.
  1. Sign up at https://skimlinks.com/publishers/
  2. After approval, set `NEXT_PUBLIC_SKIMLINKS_ID=<your-publisher-id>` in
     Vercel → project → Settings → Environment Variables → redeploy.
  See `docs/affiliate-strategy.md` for full context.

- [ ] **Amazon Associates application** *(Wave 4c ships Amazon links + `withAmazonTag()` helper —
  inert until `NEXT_PUBLIC_AMAZON_TAG` is set)*.
  **Important:** apply only once the site has consistent traffic — Amazon requires 3 qualifying
  sales within 180 days of approval. See `docs/affiliate-strategy.md` for the eligibility rule
  and activation sequence.
  1. Apply at https://affiliate-program.amazon.com
  2. After approval, set `NEXT_PUBLIC_AMAZON_TAG=yourstore-20` in Vercel env vars → redeploy.
  One env var = all 20 Amazon product links are now monetised. No code changes needed.

- [ ] **Google Search Console** — blocks SEO measurement.
  1. https://search.google.com/search-console → Add property → URL prefix
     `https://nekoclub.vercel.app`.
  2. Choose the **HTML tag** method, copy the `content="…"` value.
  3. Set it as `GOOGLE_SITE_VERIFICATION` in Vercel env vars → redeploy (the layout metadata
     hook is already wired, env-gated) → click Verify.
  4. Submit `https://nekoclub.vercel.app/sitemap.xml` (now includes the 65 breed pages,
     /archive, /about).

## 🧹 Cleanup (optional)

- [ ] **Delete obsolete `SUPABASE_*` env vars from Vercel** (Supabase retired June 2026).
- [ ] Spot-check `docs/image-candidates.md` (written by Wave 2c, 2026-06-11) — every ✅ Applied
  image should be PD/CC with correct attribution; revert any wrong-subject picks by removing
  the `image`/`imageCredit`/`imageHref` fields (entries fail soft to emoji without them).
  Run `node web/scripts/find-images.mjs` to generate exact URLs for 🔲 Candidate entries.

## Engagement wave (2026-06-11)
- [ ] **Install Upstash Redis** (Vercel dashboard → Marketplace → Upstash Redis, free tier) to
  turn on global boop counts. It auto-adds `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`
  to the Vercel env; redeploy afterwards. Until then boops stay browser-local (by design).
- [ ] When ready for sign-in/comments: review the dormant `feat/user-interaction` branch (Clerk,
  env-gated off) — create a Clerk app (free tier) and set its env vars before merging.
