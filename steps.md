# Go-live runbook (manual steps)

Everything here is a **manual, one-time** action in an external dashboard — it can't
live in code. Do these in order when you're ready to put NekoClub online. Code-side
work (RLS policies, the deploy-safe `next.config.ts`, the refresh workflow) is already
in the repo; these steps activate it.

> Ordering rule: **apply RLS before the first deploy.** The web app ships the Supabase
> *anon* key to the browser, so the moment the site is reachable that key is public.

> All variable names, values, and where each one goes live in **[`ENV.md`](ENV.md)** — this
> file is just the procedure.

---

## 1. Apply Supabase RLS  *(required before any deploy)*

Full detail — what it does, verify, rollback — is in
[`supabase/RLS.md`](./supabase/RLS.md). Short version:

1. Supabase project → **SQL Editor**.
2. Paste and run [`supabase/rls.sql`](./supabase/rls.sql) (idempotent).
3. **Verify:** with the anon key a `select` returns rows, but an `insert` is rejected
   with an RLS error; `make agents` (service key) still writes fine.

Record here once done:

```
RLS applied on: 2026-05-22  (project ref wpkvoxvhyskfrqllazwr, via Supabase MCP)
Verified: anon read OK (200) / anon write blocked (401 RLS) / service bypasses RLS (agents unaffected)
Security advisor: clean (0 rls_disabled lints); rows preserved (items 89, item_scores 89, articles 1, news 9)
```

---

## 2. Deploy the web app to Vercel  *(private first)*

The web app is deploy-ready: `web/next.config.ts` only calls `process.loadEnvFile`
when the root `.env` exists (it won't on Vercel), and images are `unoptimized`.

1. **Import the repo** at [vercel.com/new](https://vercel.com/new) →
   `alanadesso/nekoclub`.
2. **Root Directory:** `web` (Vercel auto-detects Next.js 16).
3. **Environment Variables** (Project → Settings → Environment Variables) — add **only** the
   two read-side keys from [`ENV.md` §2](ENV.md); **never** the service key.
4. **Deployment Protection** (Project → Settings → Deployment Protection): turn on
   **Vercel Authentication** (or a password) so only you/invitees can reach it.
5. Deploy. Confirm `/`, `/videos`, `/news`, `/japan`, `/catdle` render with live data,
   and that the **service key is absent** from the client bundle (DevTools → Sources).

**Go public later:** once you've re-verified RLS on the live URL, disable Deployment
Protection. (Optional: set a real domain and update the hard-coded
`http://localhost:3000` base in `web/src/app/layout.tsx`, `sitemap.ts`, and the
`metadataBase` for correct SEO/canonical URLs.)

```
Vercel project: nekoclub (team alanadessos-projects)   URL: https://nekoclub.vercel.app
First deployed: 2026-05-22   Visibility: PUBLIC (anonymous) — safe because RLS is on
```

> Gotcha hit during first deploy: the project imported with **Framework Preset = null**, so every
> route 404'd despite a clean `next build`. Fixed permanently by committing `web/vercel.json` with
> `{"framework":"nextjs"}` — future deploys auto-detect correctly. Env vars `SUPABASE_URL` +
> `SUPABASE_ANON_KEY` are set in the Vercel dashboard (see [`ENV.md` §2](ENV.md)).

---

## 3. Daily content refresh  *(scaffolded, OFF by default)*

The workflow [`.github/workflows/refresh.yml`](./.github/workflows/refresh.yml) runs
`scout → judge → japan → news`. It is **manual-only** until you activate the schedule.

1. **Add repo secrets** (GitHub → Settings → Secrets and variables → Actions → *New
   repository secret*) — the list is in [`ENV.md` §3](ENV.md).
2. **Test it manually:** Actions tab → *refresh-content* → **Run workflow**. Confirm new
   rows in Supabase and traces in Langfuse.
3. **Activate the daily schedule (only when you want it):** uncomment the `schedule:`
   block in `refresh.yml` and push. Until then it never runs on its own.

---

## 4. (Optional) Embed cat TikToks, Instagram posts & Pinterest pins

The `scout` agent embeds **TikTok** videos via keyless oEmbed: it **defaults to one
@orange.cat899 video**, or set `TIKTOK_VIDEO_URLS` (comma-separated) in `.env` and/or as a CI
secret to use your own, then run `make scout`. Set it to an empty string to skip TikTok.

**Instagram** works the same way via `INSTAGRAM_POST_URLS` (comma-separated post/reel URLs) —
keyless, since we build the embed blockquote ourselves rather than using Instagram's
token-gated oEmbed API. It **defaults to one @nala_cat post** so the tab isn't empty; override
with your own cat URLs. TikTok + Instagram appear on the **/videos** tab (Instagram renders
client-side via `embed.js`; if a post is removed it falls back to a "View on Instagram" link).

**Pinterest** uses `PINTEREST_PIN_URLS` (comma-separated pin URLs) — keyless `embedPin` widget
hydrated by `pinit.js`, **defaulting to one cat pin**. Pins are images, so they appear on the
**Photo Feed** (`/`) alongside the cat photos, not on /videos.
