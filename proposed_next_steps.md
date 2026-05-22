# Proposed next steps

NekoClub is **live** at https://nekoclub.vercel.app (Next.js 16 on Vercel, Supabase **RLS on**,
public). Everything in the original backlog is shipped except the items below. Ordered roughly by
value / effort.

## 1. Content & media polish (3 small PRs, planned)
- **Legend images for every entry** + fix the not-cropped sizing. Myth/history already use PD/CC
  Wikimedia photos; the rest (Garfield, Nyan, Hello Kitty…) would use Wikipedia images.
  ⚠️ **Copyright caveat:** those are non-free — fine for a hobby site, but revisit (license or
  revert to emoji) before any heavy public/commercial push, since the site is now public + headed
  toward affiliate revenue.
- **Real cat sounds** — replace/augment the synthesised Web-Audio sounds with CC/PD recordings from
  Wikimedia Commons (verify each licence), with attribution; keep the synth as a fallback.
- **Real affiliate products** — swap the placeholder cards for real cat-product links + images
  (search-and-fill, non-affiliate at first); wire an Amazon Associates tag when you have one. Keep
  the disclosure + `rel="sponsored nofollow"`.

## 2. Turn on the daily refresh (optional)
Add the agent-side secrets to GitHub Actions and uncomment the `schedule:` cron in
`.github/workflows/refresh.yml` so content refreshes itself daily (see README → *Daily content refresh*).

## 3. Make it properly public-grade
- **Custom domain** (optional) + replace the hard-coded `http://localhost:3000` base in
  `web/src/app/layout.tsx`, `sitemap.ts`, and `metadataBase` with the real URL so SEO/canonical
  tags and JSON-LD are correct.
- **Responsive-craft pass** — make every tab fully mobile/tablet-friendly (layouts, breakpoints,
  touch targets); this was always flagged as a later polish item.
- **SEO/GEO** — the project ships per-page metadata + sitemap/robots/JSON-LD; once the real domain
  is set, submit the sitemap and verify rich results.

## 4. Post-PoC roadmap (from PROJECT.md appendix — bigger bets)
Blog/Writer agent · programmatic breed/encyclopedia pages · product & food recommendations
(affiliate, the money-maker) · adoption finder (Petfinder) · accounts + cat profiles + an AI Cat
Concierge · community surfaces (build last; needs moderation). Sequence: content & recs first
(value with zero users), community last.

## Guardrails to keep
Embeds + licensed APIs only · Japanese posts recreated not republished · no service key client-side ·
fail-soft everywhere · RLS stays on while public.
