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

## A. New cat tools & micro-apps  *(no-DB, client/static — SEO magnets, value with zero users)*

- **Cat name generator + names wiki** — browse by theme (mythology, food, pop-culture, Japanese,
  puns, black-cat, by colour/pattern), gender, a random spinner, and meanings; shareable "name
  reveal" card. (Very high search volume — "cat names".)
- **Cat-safe plants & toxins checker** — sibling to `/can-cats-eat` for plants/household items
  (lilies!, common houseplants, foods), ASPCA-style, with clear vet disclaimers.
- **Coat & pattern guide** — tabby, calico, tortie, tuxedo, colourpoint, bicolour + a coat-genetics primer.
- **Calculators:** cat→human age (have it) · litter/food **cost calculator** · **kitten growth /
  feeding-by-weight** · pregnancy & gestation timeline · vaccination/deworming schedule.
- **Quizzes & fun:** expand "which cat are you?" · **cat zodiac / star-sign** page · **meow translator /
  sound decoder** building on `/body-language` + `/sounds`.
- **Cat first-aid & emergency basics** (informational, "call your vet" framing).
- **Adoption finder** — Petfinder / RescueGroups / Adopt-a-Pet API, search by location + breed.
- **Cat-café / cat-friendly-place finder** (map) and **DIY catio & furniture guides**.

## B. "Cats Everywhere" — culture, wordplay & the many meanings of CAT

- **Cat-ymology & idioms** — copycat, cool cat, fat cat, cat nap, cat burglar, cat's cradle, cat's
  eye, catwalk, herding cats, curiosity killed the cat, raining cats & dogs, let the cat out of the
  bag — plus cat idioms around the world.
- **"CAT" everywhere** — CAT scan (CT), **Caterpillar Inc.**, the `cat` Unix command, Cat 5/6 cable,
  CAT (computer-aided translation), clear-air turbulence, catamaran, category, catalogue, catalyst,
  **Schrödinger's cat**, cat bond, cat o' nine tails — a playful "is it actually about the animal?" page.
- **Famous cats in history** — Larry & Palmerston (UK government mousers), Tama the station master,
  Choupette, Unsinkable Sam, Trim, CC (first cloned cat), **Félicette (first cat in space)**, Bob.
- **Cats in science** — purr frequencies, the righting reflex, tongue papillae, vision/taste, Schrödinger.
- **Cats in art & literature** — Louis Wain, Steinlen's *Le Chat Noir*, Kuniyoshi's ukiyo-e cats,
  T. S. Eliot's *Old Possum's*, Edward Gorey (use PD/CC imagery via Commons).
- **Cat music jukebox** — Cat Stevens / Yusuf, Stray Cats, Cat Power, The Cure "Love Cats", "Year of
  the Cat", "Honky Cat", The Pussycat Dolls, "What's New Pussycat" — embedded official audio/video.
- **Cats on screen** — directory of films/shows (Aristocats, Puss in Boots, A Street Cat Named Bob,
  Tiger King) with links/embeds.
- **Big cats & conservation** — lions → tigers → cheetahs explainer + reputable charity links.
- **Cat calendar** — International Cat Day (Aug 8), Black Cat Appreciation Day, Hug Your Cat Day… with
  shareable cards.

## C. Cool cat brands & a real shop  *(see [`docs/`](docs/) affiliate playbook)*

- **"Cool cat brands" showcase** that doubles as affiliate content: **PUMA** (the leaping puma),
  **CAT / Caterpillar Footwear**, **Catbird** jewelry, **Sanrio / Hello Kitty**, **Pusheen**, **Grumpy
  Cat**, **Tabbisocks**, **Catio Spaces**, plus big-cat logos (Jaguar, Lynx).
- **Wire real affiliate networks** (replacing the current un-tagged links): **Amazon Associates**
  (DE/FR/IT/.com), **Awin** (Caterpillar, Redbubble), **CJ** (PUMA), **Impact** (Target Cat & Jack,
  Redbubble), **Rakuten** (Catbird), **Zazzle** (Grumpy Cat, ~15%), **Skimlinks** (catch-all). Add a
  proper disclosure page. *(Switzerland-friendly notes are in `docs/`.)*
- **Comparison tools** — litter / food by life-stage, weight, allergies (informational, "ask your
  vet") · a **deals / price-drop agent** ("new & on sale this week").

## D. Curated cat link directory & resources

A vetted directory of the best of the cat web: health authorities (Cornell Feline Health Center,
International Cat Care / iCatCare, ASPCA), adoption (Petfinder, Adopt-a-Pet), communities (TheCatSite,
r/cats), charities, **shelter livecams / webcams**, and standout cat creators.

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
