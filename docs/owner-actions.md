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

- [ ] **Enable Vercel Web Analytics** — blocks measurement (Wave 4b adds the `<Analytics />`
  component; it's inert until enabled).
  Vercel dashboard → project `nekoclub` → Analytics → Enable.

## 🟠 Pending — signups (need a human identity)

- [ ] **Create social accounts** (X + Reddit + Instagram first) — blocks live footer social
  links (Wave 4a renders only non-null links from `web/src/lib/socials.ts`) and the marketing
  plan's distribution channels. After signup, fill the `href` values in `socials.ts`.

- [ ] **Skimlinks signup** — backstop affiliate monetisation. After approval, set
  `NEXT_PUBLIC_SKIMLINKS_ID` in Vercel → project → Settings → Environment Variables → redeploy.
  (Wave 4c ships the script env-gated; without the var, nothing loads.)

- [ ] **Amazon Associates application** — primary affiliate program. Note the eligibility rule:
  **3 qualifying sales within 180 days** of acceptance, so apply once the site has some traffic
  (see `docs/affiliate-strategy.md` after Wave 4). After approval, set `NEXT_PUBLIC_AMAZON_TAG`
  in Vercel env vars → redeploy. One env var = monetisation on; no code changes needed.

- [ ] **Google Search Console** — blocks SEO measurement (Wave 5). Add the property for
  `https://nekoclub.vercel.app`, verify via the HTML-tag method (`GOOGLE_SITE_VERIFICATION`
  env var if Wave 5 added the metadata hook, else upload method), then submit
  `https://nekoclub.vercel.app/sitemap.xml`.

## 🧹 Cleanup (optional)

- [ ] **Delete obsolete `SUPABASE_*` env vars from Vercel** (Supabase retired June 2026).
- [ ] Spot-check `docs/image-candidates.md` (written by Wave 2c, 2026-06-11) — every ✅ Applied
  image should be PD/CC with correct attribution; revert any wrong-subject picks by removing
  the `image`/`imageCredit`/`imageHref` fields (entries fail soft to emoji without them).
  Run `node web/scripts/find-images.mjs` to generate exact URLs for 🔲 Candidate entries.
