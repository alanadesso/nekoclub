# Proposed next steps

NekoClub is **live** at [https://nekoclub.vercel.app](https://nekoclub.vercel.app) (Next.js 16 on
Vercel, Supabase **RLS on**, public). This is the running idea backlog — a roadmap to make NekoClub
genuinely **the home for cat people**.

> **Sequencing principle:** content, tools, wordplay, recommendations, a link directory and SEO all
> deliver value (and revenue) with **zero users** — do these first. Identity/personalization next.
> **Community last** (it carries an ongoing moderation + safety cost). Research backing for several
> sections lives in [`docs/`](docs/).

---

## Done / immediate

- ✅ **Content & media polish** — legend images from free Wikimedia Commons, real CC cat sounds, real
  product cards, uncropped photos.
- 🔜 **Activate the daily refresh** — add the agent-side secrets to GitHub Actions and uncomment the
  `schedule:` cron in `.github/workflows/refresh.yml` (see README → *Daily content refresh*).
- 🔜 **Public-grade basics** — custom domain + replace the hard-coded `http://localhost:3000` base in
  `web/src/app/layout.tsx`, `sitemap.ts`, `metadataBase` (correct SEO/canonical/JSON-LD); a
  **responsive-craft pass** (mobile/tablet); submit the sitemap; add **privacy-friendly analytics**
  (Plausible/Umami).
- 🔜 **Monetise the existing cards** — add an Amazon Associates / retailer tag to `href` in
  `web/src/lib/products.ts` + a real affiliate-disclosure page.

---

## A. ✅ New cat tools & micro-apps  *(SHIPPED — no-DB, client/static)*

Live as of May 2026:

- ✅ **Cat name generator + names wiki** at `/names` — 170 names across 11 themes (Japanese, mythology, food, pop-culture, puns, black-cat, by-colour, nature, regal, tiny, classic), gender + colour filters, random spinner.
- ✅ **Cat-safe plants & toxins checker** at `/plants` — 69 plants/household items/essential oils, with vet disclaimers and category filters.
- ✅ **Coat & pattern guide** at `/coats` — 11 coat patterns + 10 genetics mini-explainers (orange O-gene, dilute, white spotting S, colourpoint cs, longhair FGF5, etc.).
- ✅ **Calculators hub** at `/tools` with sub-pages for:
  - `/tools/food-cost` — annual food + litter cost estimator (diet × litter × weight × cats).
  - `/tools/kitten-growth` — weight-by-week + daily kcal guideline.
  - `/tools/pregnancy` — 8-stage gestation timeline + due-date calculator.
  - `/tools/vaccinations` — typical FVRCP / rabies / FeLV schedule + deworming table.
  - `/tools/first-aid` — 14 emergencies (choking, bleeding, heatstroke, seizure, poisoning, urinary blockage…) with poison hotlines.
- ✅ **Cat zodiac** at `/zodiac` — Western + Japanese zodiac archetypes.
- ✅ **AI-backed `/can-cats-eat`** — every entry now has a real Wikimedia Commons photo (31/32), and unknown foods get an **"Ask the AI"** lookup that calls Adesso AI Hub (via `/api/food-check`) for a structured safety verdict + matching image. Langfuse-traced, fail-soft.

Stubbed (awaiting API keys):

- 🔜 **Adoption finder** at `/tools/adoption` — placeholder with curated direct links; wire the Petfinder Developer API when ready.
- 🔜 **Cat-café finder** at `/tools/cat-cafe-finder` — placeholder with curated worldwide list; wire Google Maps Places when ready.

Still to do (intentionally deferred):

- ⏳ Meow translator / sound decoder building on `/body-language` + `/sounds`.
- ⏳ DIY catio & furniture guides (longer-form content — needs the blog/Writer agent in **E**).

## B. ✅ "Cats Everywhere" — culture, wordplay & the many meanings of CAT  *(SHIPPED)*

Live at `/culture` (hub) with nine sub-pages:

- ✅ `/culture/idioms` — 40 cat phrases (30 English + 10 non-English: German, French, Italian, Spanish, Japanese).
- ✅ `/culture/meanings` — 30 entries spanning CT/CAT scans, Caterpillar Inc., `cat(1)`, Cat 5/6 cabling, Schrödinger's cat, catamarans, cat bonds — with an "actually a cat?" flag.
- ✅ `/culture/famous` — 24 history-making cats (Larry, Tama, Choupette, Unsinkable Sam, Trim, CC, Félicette, Bob, Stubbs, Towser, Creme Puff…).
- ✅ `/culture/science` — 20 explainers (purr frequencies, righting reflex, papillae, sweet blindness, tapetum, Toxoplasma, sex-linked orange gene, Schrödinger).
- ✅ `/culture/art` — 23 works (Wain, Steinlen, Kuniyoshi, Manet, Kahler, Picasso, Eliot, Carroll, Sōseki, Murakami, Hemingway's polydactyls).
- ✅ `/culture/music` — 24 tracks + 8 cat-named artists (The Lovecats, Year of the Cat, Honky Cat, Stray Cat Strut, Memory, Aristocats; Cat Stevens, Cat Power, Doja Cat). Links out to official YouTube.
- ✅ `/culture/screen` — 32 films/shows (Aristocats, Puss in Boots, Lion King, Kedi, Tiger King, Cats 2019…).
- ✅ `/culture/big-cats` — 20 wild Felidae species (IUCN status, range, threats) + 12 conservation orgs.
- ✅ `/culture/calendar` — 23 cat holidays/observances with shareable framings.

## C. ✅ Cool cat brands & affiliate landing  *(showcase SHIPPED — real affiliate tags pending)*

Live at `/brands` + `/disclosure`:

- ✅ 32 brands across 8 categories (footwear/fashion, jewelry, characters/licensed, autos, tech/industrial, lifestyle, drinks/food, conservation nonprofits) — featuring PUMA, CAT Footwear, Catbird, Hello Kitty, Pusheen, Grumpy Cat, Jaguar, Tiger Beer, Litter-Robot, Chewy, Panthera, Cats Protection, and more.
- ✅ Each card carries an `affiliate_status` badge (live-affiliate, indirect via Amazon, no-affiliate, donation-only), affiliate-network notes paraphrased from `docs/compass_artifact_wf-ba5d9a5f-5db2-4384-aba8-8f7edf97aeab_text_markdown.md`, and `rel="sponsored nofollow"` outbound links.
- ✅ Affiliate disclosure page at `/disclosure`.

Pending:

- 🔜 Apply real affiliate tags to the URLs (CJ for PUMA, Awin for CAT Footwear, Rakuten for Catbird, Amazon Associates for the rest) — currently the cards link to clean retailer URLs.
- ⏳ Comparison tools (litter / food by life-stage) — defer until we have traffic to justify the maintenance.
- ⏳ Deals / price-drop agent — defer.

## D. ✅ Curated cat link directory & resources  *(SHIPPED)*

Live at `/links` — 67 vetted entries across 10 sections:

- ✅ Health authorities (Cornell Feline Health Center, iCatCare, ASPCA, AVMA, VCA, WSAVA)
- ✅ Adoption & rescue (Petfinder, Adopt-a-Pet, RescueGroups, Best Friends, Battersea, Cats Protection, Blue Cross, Alley Cat Allies)
- ✅ Communities (TheCatSite, r/cats, r/CatsStandingUpStraight, r/IllegallySmolCats, r/SupermodelCats, Modern Cat community)
- ✅ Charities & wild-cat conservation (Panthera, Snow Leopard Trust, Cheetah Conservation Fund, Big Cat Rescue, IFAW Cats, Wildlife SOS, Born Free)
- ✅ Shelter livecams (Tinykittens, Kitten Academy, Best Friends, Cat Town, etc.)
- ✅ Creators & personalities (Cole & Marmalade, Jackson Galaxy, Kitten Lady, Modern Cat magazine, Catster)
- ✅ Reference & encyclopedia (Wikipedia portals, Britannica, Smithsonian, Wikimedia Commons cats)
- ✅ Breed registries (CFA, TICA, FIFe, GCCF, WCF, ACFA)
- ✅ News & magazines (Catster, Modern Cat, Your Cat UK, I Heart Cats, The Dodo)
- ✅ Vet tools & emergency (AAFP Cat-Friendly Practice finder, poison hotlines)

## E. Content engine — blog + SEO/GEO  *(use the installed `.agents/skills` SEO toolkit)*

- **Blog / Writer agent** — original care guides, breed deep-dives, "best of" listicles, news explainers.
- **Programmatic breed encyclopedia** — expand well beyond the current 10 breeds with real data +
  free Commons photos.
- Drive topics with the SEO skills (keyword-research, seo-content-writer, internal-linking,
  geo-content-optimizer) and add **FAQ / HowTo / Article schema** for rich results + AI-citation readiness.

## F. More aggregation & embeds

- More YouTube channels + curated TikTok / Instagram / Pinterest; **Reddit** cat subs (r/cats,
  r/CatsStandingUpStraight); **shelter livestreams**. Expand news with categories (science, rescue,
  viral) + more sources.
- **Agent-picked *relevant* post images** — add a nullable `image_url` to `articles`/`news` (**a
  schema/contract change — call it out**) so the agents attach a fitting licensed image instead of the
  current decorative random photo.

## G. Engagement & fun  *(light, low-moderation)*

- **Cat of the Week/Month**, photo submissions + voting, **Caption This**, **Meme Battle**, a **Cat
  Bracket** tournament. More games: daily cat-trivia **streak**, cat memory-match, cat-themed 2048.
- **Shareable "loud-moment" generators** (per `docs/` design + creative briefs): a which-cat-are-you
  card, a cat-name reveal, a "Wrapped"-style yearly card — engineered to be screenshotted to TikTok/Reels.

## H. Identity & personalization

User accounts + **cat profiles** (breed, age, photos) · an **AI Cat Concierge** chat that knows the
user's cat · a weekly **personalized email digest** / real **newsletter** (Resend/Buttondown) + site RSS.

## I. Community  *(build LAST — needs a crowd + moderation; see [`docs/`](docs/))*

Q&A board (with AI first-draft answers) · topic forums (health / behaviour / breeds) · **Lost & Found**
+ local groups · reputation / badges. ⚠️ **Honest caution from the research:** forums are
**non-passive** — expect 18–36 months of hands-on moderation, and forum RPMs run ~1/5–1/10 of blog
RPMs. Seed with content first; never launch an empty community surface.

## J. Brand, design & virality  *(see [`docs/`](docs/) design + creative + growth briefs)*

A distinctive, Gen-Z-native visual identity + a mascot · one or two intentional "loud", screenshot-able
moments amid a calm shell · an **OG-image generator** for shareables · a **social cross-post agent**
that produces native 9:16 clips for TikTok / Reels / Shorts (no watermarks) using Collab/duet mechanics.

## K. Platform & technical hardening

i18n (DE/FR for Switzerland) · PWA / installable · accessibility + Core Web Vitals · error monitoring ·
a small test suite · CI checks · activate the daily cron.

## Monetization layering (sequence)

Affiliate (cat brands + product/food recs) → display ads → **premium tier** (ad-free, advanced
concierge, exclusive contests) → sponsored content → marketplace.

---

## Guardrails to keep

Embeds + licensed/CC content only (never scrape-and-rehost) · Japanese posts recreated, not republished
· no service key client-side · fail-soft everywhere · RLS stays on while public · health/food content
is **informational only**, never prescriptive ("ask your vet").
