# Environment variables & secrets

Every value NekoClub needs, grouped by **where it goes**. Fill these in the right place;
**do not commit real values or paste secrets into chat/PRs.**

## 🔐 Sensitivity

| Variable | Sensitivity | Notes |
|---|---|---|
| `SUPABASE_URL` | public | e.g. `https://wpkvoxvhyskfrqllazwr.supabase.co` |
| `SUPABASE_ANON_KEY` | public | ships to the browser by design (read-only once RLS is on) |
| `SUPABASE_SERVICE_KEY` | **SECRET** | bypasses RLS — agents only. **Never** in Vercel or the client. |
| `AIHUB_BASE_URL` | low | Adesso AI Hub endpoint |
| `AIHUB_API_KEY` | **SECRET** | |
| `AIHUB_MODEL` | low | e.g. `gpt-oss-120b-sovereign` |
| `LANGFUSE_PUBLIC_KEY` | low | |
| `LANGFUSE_SECRET_KEY` | **SECRET** | |
| `LANGFUSE_HOST` | low | e.g. `https://cloud.langfuse.com` |

Content sources (all low-sensitivity, all keyless): `YOUTUBE_CHANNEL_ID`, `JAPAN_RSS_URL`,
`NEWS_RSS_URL`, `TIKTOK_VIDEO_URLS`, `INSTAGRAM_POST_URLS`, `PINTEREST_PIN_URLS`. These now ship
with **real working defaults** in `.env.example` (and the agents) — edit to change, not required.

---

## 1. Local `.env` (repo root) — for the agents + local web

Copy [`.env.example`](.env.example) → `.env` and fill it in. The agents read it; the web app
loads it via `next.config.ts`. This is the **full** set (all of the table above). Gitignored.

```bash
cp .env.example .env   # then fill in the blanks
```

## 2. Vercel — Project → Settings → Environment Variables (web reads ONLY)

Add **only these two** (both public). **Never** add the service key.

```
SUPABASE_URL=https://wpkvoxvhyskfrqllazwr.supabase.co
SUPABASE_ANON_KEY=        # Supabase → Settings → API → "anon" / publishable key
```

## 3. GitHub Actions secrets — Settings → Secrets and variables → Actions

Only needed to run the daily refresh workflow (`.github/workflows/refresh.yml`).

Required:
```
SUPABASE_URL=
SUPABASE_SERVICE_KEY=     # SECRET (service_role)
AIHUB_BASE_URL=
AIHUB_API_KEY=            # SECRET
AIHUB_MODEL=
LANGFUSE_PUBLIC_KEY=
LANGFUSE_SECRET_KEY=      # SECRET
LANGFUSE_HOST=
```
Optional: `YOUTUBE_CHANNEL_ID`, `JAPAN_RSS_URL`, `NEWS_RSS_URL`, `TIKTOK_VIDEO_URLS`,
`INSTAGRAM_POST_URLS`, `PINTEREST_PIN_URLS`.

## 4. RLS — no variables

Going public needs no new variables — just run [`supabase/rls.sql`](supabase/rls.sql) in the
Supabase SQL Editor (read-only `select` policies for the anon key; the service key bypasses RLS,
so the agents are unaffected). See [`steps.md`](steps.md) for the procedure.
