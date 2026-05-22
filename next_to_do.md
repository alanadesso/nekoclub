# Next steps — status

## ✅ Done & merged to `main`
- **Next.js 16** upgrade (Turbopack) + hydration fix.
- **Supabase RLS** scaffold (`supabase/rls.sql` + `RLS.md`) — ready to apply.
- **Vercel deploy runbook** (`steps.md`) + deploy-safe `next.config.ts`.
- **Daily-refresh** GitHub Actions workflow — **scaffold only, not activated**.
- **Social embeds (all keyless, with default cat examples):** YouTube + TikTok + Instagram
  on `/videos`; Pinterest on the Photo Feed `/`.
- **Feed split** (`/` photos vs `/videos`), **randomized quiz**, **legend images** (myth/history),
  **all breeds shown** on `/breeds` with Wikimedia photos.
- Docs (CLAUDE / PROJECT / README) kept in step.

## 🔜 In progress (from `new_ideas.md`, now folded in)
- **Legends:** image for *every* entry incl. copyrighted characters (owner-accepted risk) + fix
  cropping. *(PR pending)*
- **Real cat sounds** from Wikimedia (replace/augment the synth). *(PR pending)*
- **Real affiliate products** + images instead of placeholders. *(PR pending)*

## 🚦 To go live (owner-only, needs your accounts)
See **[`steps.md`](steps.md)** for the procedure and **[`ENV.md`](ENV.md)** for every variable
and where it goes.
1. **Apply Supabase RLS** — run `supabase/rls.sql` in the SQL Editor + verify. *(before any deploy)*
2. **Deploy to Vercel** — Root Dir `web`, the two public env vars (ENV.md §2), Deployment
   Protection on (**private first**), then flip public once RLS is verified.
3. **(Optional) Activate the daily refresh** — add the GitHub Actions secrets (ENV.md §3) and
   uncomment the `schedule:` cron.
