# Proposed next steps

NekoClub is **live** at https://nekoclub.vercel.app (Next.js 16 on Vercel, Supabase **RLS on**,
public). Everything in the original backlog is shipped except the items below. Ordered roughly by
value / effort.

## 1. Content & media polish — ✅ DONE
- **Legend images** — every entry that has a *freely-licensed* Wikimedia Commons image now shows one
  (Tenniel's Cheshire Cat, Doré's Puss in Boots, PD Felix, real CC photos of Grumpy Cat / Lil Bub /
  Maine Coons, CC photos of Hello Kitty / Doraemon / Tom & Jerry / *Cats* the musical real-world
  displays). Copyright-safe: **no Wikipedia fair-use art** — entries with no relevant free image
  (Maru, Nyan Cat, Garfield, Sylvester, Creme Puff, 'Memory', Cats 2019) stay emoji. Cropping fixed
  (`object-contain`) on legends **and** breeds.
- **Real cat sounds** — `/sounds` now plays real CC/CC0 Wikimedia recordings (a Siamese meow, a purr)
  with attribution, alongside the synthesised set.
- **Real affiliate products** — cards link to real product pages (Litter-Robot 4, Feandrea cat tree,
  PetSafe Drinkwell, Go-Cat Da Bird, FURminator, K&H window bed) with freely-licensed representative
  images. **Not yet monetised** — add an Amazon Associates / retailer tag to `href` in
  `web/src/lib/products.ts`. Disclosure + `rel="sponsored nofollow"` kept.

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
