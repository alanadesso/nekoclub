# Cat Aggregator — Interactive Direction Brief

> **What this is.** A creative + capability brief for an AI agent that will refactor the frontend of an existing cat-content-aggregator app to feel *truly modern, kinetic, and alive*, with **easter eggs as the headline feature**. This is a **goal and taste document, not an implementation spec.** The stack is whatever already exists — you (the implementing agent) decide the *how* by reading the repo and adapting. This doc tells you the **target experience**, the **skillset to deploy**, and **which specific element to borrow from which reference site** to hit a modern bar.

---

## 0. How to use this brief

1. **Read the existing codebase first.** Infer its conventions, then achieve the experiences below *in that idiom*. Nothing here prescribes a framework, file layout, or library — choose what fits what's already there.
2. **Optimize for the felt experience, not for matching a snippet.** The "steal lists" name an *effect and a source*, not code. Recreate the feeling; the technique is your call.
3. **Eggs are the star.** Everything else (cursor, scroll, sound, feed) is the stage that makes discovering them feel rewarding.
4. **Hold the principles in §5 as hard constraints.** They're goals, not implementation details — honor them however your stack does it (e.g. avoid server/client rendering mismatches for anything random or time-based; this is on you to handle correctly for the framework in use).
5. **You may inspect the reference sites directly** (see §4) to ground your choices — but borrow ideas and patterns, never lift assets or code wholesale.

---

## 1. The goal — what "truly modern" means here

The site should feel like a **living, playful, internet-native space** — not a content grid with animations bolted on. Concretely, "modern" for this project means:

- **Alive on arrival.** Within two seconds the visitor senses personality: the cursor has character, motion has weight, the page reacts to them.
- **Rewards curiosity.** Poking at things does something. The site quietly teaches "everything here is pokeable," then pays it off with hidden eggs and a sense of discovery.
- **Kinetic, not busy.** Confident motion and bold type — but choreographed, never noisy. Maximalism with intent.
- **Tactile.** Hover, drag, scroll, and click all *feel* physical — weight, easing, momentum, springiness.
- **Shareable.** At least one signature moment a teen would screen-record and send to a friend.
- **Fast and respectful.** Smooth on a mid-range phone, accessible, sound off by default, never annoying. Modern is also *performant and considerate*.

The north-star vibe sits between **neal.fun** (playful, discovery-driven, internet-native) and **obys.agency** (kinetic, confident, designed), translated into cats.

---

## 2. The skillset to deploy

Treat these as the competencies the refactor needs. Each lists the capability and the **bar for "modern."**

1. **Cursor craft** — a custom, characterful cursor that doubles as a feedback channel. *Bar:* it morphs/reacts contextually and feels magnetic, not just a swapped icon.
2. **Scroll choreography** — scroll as a directed experience: smooth momentum, parallax depth, scroll-triggered reveals, kinetic type. *Bar:* scrolling feels "expensive" and intentional, with at least one scroll-driven surprise.
3. **Physics & play** — draggable, throwable, springy elements. *Bar:* one genuinely fun physical interaction (a board you can fling cats around).
4. **Microinteraction polish** — every hover/tap/like has a crafted response with good easing and timing. *Bar:* interactions feel springy and satisfying, with sound + particle payoff where it counts.
5. **Sound design** — a small, coherent SFX/ambient vocabulary. *Bar:* tasteful, muted by default, adds cozy personality (purrs, mrrps) without being a gimmick.
6. **Easter-egg systems** — triggers, state, throttling, and a discovery/collection layer. *Bar:* eggs feel like a *game* with a tracker, not scattered jokes.
7. **Motion accessibility** — reduced-motion fallbacks and keyboard/touch parity baked into every effect. *Bar:* the site is fully usable and pleasant with motion and sound off.
8. **Performance budgeting** — lazy-load heavy effects, animate cheaply, protect frame rate. *Bar:* 60fps interactions, no layout shift, fast first load.

> Libraries that live in this space (for your awareness, not a mandate — pick what suits the repo): smooth-scroll (e.g. Lenis), scroll/timeline animation (e.g. GSAP/ScrollTrigger), declarative React motion (e.g. Framer Motion), 2D physics (e.g. Matter.js), confetti/particles (e.g. canvas-confetti), audio (e.g. Howler), a cursor-chasing cat (e.g. oneko.js). Use, swap, or skip freely.

---

## 3. The steal list — which element from which reference, and why

This is the heart of the brief. Each entry: **borrow [element] from [site] → why it reads as modern → how it becomes cats.** Recreate the *effect*; adapt the implementation to the existing code.

### Cursor & pointer
- **obys.agency — the magnetic, morphing custom cursor.** *Why modern:* the cursor becomes brand + feedback in one; it elastically snaps to interactive elements and changes shape by context. *Cats:* a paw cursor that eases-snaps to buttons and morphs into a "grab"/yarn shape over draggable cards.
- **oneko.js — the pixel cat that chases the cursor.** *Why modern:* instant personality and nostalgia; it makes the mascot literally present. *Cats:* this *is* the site mascot, trailing the pointer on desktop, sitting/sleeping when idle.
- **aristidebenoist.com / robin-mastromarino.com — cursor-driven image displacement.** *Why modern:* a tactile, "liquid" reaction to pointer movement. *Cats:* a subtle fur-ripple/warp on cat images as the cursor sweeps across them.

### Scroll & motion
- **moonbeam.network — smooth inertia scroll + soft glow motion.** *Why modern:* this is the "premium/expensive" baseline feel; restrained, polished. *Cats:* momentum scroll as the foundation, with the background hue drifting through a cat palette as you descend.
- **obys.agency — kinetic typography on scroll.** *Why modern:* big confident type that splits/scales is the current editorial-web signature. *Cats:* oversized words ("MEOW", "CHONK", "ZOOMIES") punctuating the feed between sections.
- **meowwolf.com — scroll as immersive descent.** *Why modern:* scrolling becomes a narrative journey through "worlds." *Cats:* scrolling deeper passes through shifting cat "dimensions"/themes.
- **species-in-pieces.com — CSS polygon morphing.** *Why modern:* striking shape-shifting with zero 3D, fully performant. *Cats:* a cat silhouette that morphs between breeds/poses as a section advances.

### Feed & layout
- **hattiestewart.com — sticker / doodle-bomb collage.** *Why modern:* the Gen-Z maximalist scrapbook aesthetic, hand-made and clashing on purpose. *Cats:* the feed as a "cat wall" sticker board — washi-tape corners, slight tilt, doodles around cards.
- **studiofeixen.ch — maximalist saturated color + playful type grid.** *Why modern:* bold color blocking that still reads as *designed*, not messy. *Cats:* color-blocked feed sections with big, playful category labels.
- **messenger.abeto.co — game-feel joy and cozy character world.** *Why modern:* turns ordinary browsing into play. *Cats:* the draggable/throwable physics "sticker mode" — fling and stack cats.
- **neal.fun — everything invites experimentation.** *Why modern:* the entire surface signals "try poking this." *Cats:* cards reward poking — boop, drag, double-tap-to-like — so curiosity is trained early.

### Microinteractions
- **patatap.com — input → synchronized sound + shape burst.** *Why modern:* immediate, musical cause-and-effect delight. *Cats:* like/boop bursts pairing a sound with heart/paw particles; a "meow keyboard" egg where keys trigger sounds + shapes.
- **moonbeam.network — restrained hover lift/glow.** *Why modern:* polish through subtlety. *Cats:* cards lift with a gentle glow on hover — crafted, not garish.

### Sound
- **purrli.com — ambient purr as a *mode*.** *Why modern:* a novel, sticky, cozy toggle rather than decorative noise. *Cats:* a "cozy mode" that layers an ambient purr with a warm, dimmed theme.
- **patatap.com — musical UI feedback.** *Why modern:* sound as interaction reward. *Cats:* a small SFX vocabulary (mrrp / brrt / squeak), always muted by default.

### Personality, chaos & easter eggs
- **neal.fun — hidden surprises + a sense of discovery.** *Why modern:* this is the model for making eggs *the feature* via a collection/tracker. *Cats:* a hidden "litter box" that tracks "X of N cats found" (see §6).
- **resn.co.nz — comical hidden weirdness for the curious.** *Why modern:* eggs as brand voice; rewarding exploration with "good weird." *Cats:* rare absurd eggs (a cat knocking a UI element off the "table," then it bounces back).
- **bruno-simon.com — eggs/play as first-class, plus a console easter egg.** *Why modern:* the experience itself is the reward, with achievement-like payoffs. *Cats:* an ASCII-cat console message; "nine lives" unlocks; an achievement feel to discovery.
- **nyan.cat — one iconic, shareable, meme-native moment.** *Why modern:* a single looping signature beat that's instantly screen-record-able. *Cats:* a rare Nyan-style fly-by as the shareable signature egg.
- **dinostomatopie.com — ironic Y2K/retro maximalist personality.** *Why modern:* "in on the joke," internet-native voice that Gen-Z reads as authentic. *Cats:* an optional Y2K "cat mode" skin — a visitor-counter wink and tasteful, ironic retro touches.

### Loading & transitions
- **obys.agency / ohzi.io — choreographed page transitions.** *Why modern:* navigation feels intentional, like a cut in a film. *Cats:* a tail-swipe / "cat wipe" transition between routes.
- **(loading)** *Cats:* a grooming cat or unraveling yarn-ball as the loader, instead of a generic spinner.

---

## 3.5 Content strategy — real, embedded, and visually cohesive

The interactive layer is only half the story. A truly modern cat aggregator **feels rich and abundant**, not like a content skeleton waiting for CSS magic. This section is *non-negotiable* alongside the interaction design.

### Content sourcing & embedding
- **Real cat content, curated.** Not AI-generated; not placeholder gallery-stock. Source live, diverse cat content: user submissions (Reddit, Instagram hashtags, communities like CatsStandingUp), licensed cat memes, high-quality photography, GIFs, short videos. Variety + specificity signal "this is a real place where real cats live," not an empty shell.
- **Embeddings, not iframes.** Embed Instagram posts, TikTok videos, Twitter threads, and YouTube shorts natively (via API or oembed) rather than linking out. Keep visitors in the experience.
- **Lazy-load aggressively.** Images and embedded media load on-scroll or on-demand (play on hover), never block initial paint.
- **Caption & credit.** Every cat has a source/credit and a personality caption. Makes the site feel human, not scraped.
- **Density & abundance.** The feed should feel *full* — this is one of the few places a maximalist, dense layout is appropriate. Masonry grid with varied aspect ratios (portrait, square, landscape) so it reads rich and doesn't feel repetitive.

### Visual identity — color palette
The palette is **the first thing that signals "Gen Z modern,"** so it must be:
- **Cohesive but bold:** not a single-color monochrome, not a rainbow chaos, but 2–3 saturated primary + accent colors that sit nicely together and repeat through type, feed sections, UI accents, and theme toggles (Cat Mode, Sleepy Mode, etc.).
- **Matching the target:** teens favor saturated, neon-leaning, or jewel-toned palettes over pastels or corporate grays. Examples that read right for Gen Z:
  - A saturated coral/pink + vibrant purple + warm cream (playful, energetic).
  - Deep teal + hot pink + soft yellow (moody, electric, with warmth).
  - Candy-bright magenta + electric lime + rich navy (Y2K vibes, chaotic but intentional).
  - Dusky mauve + forest green + cream + pop of neon orange (Cute-alism / brutalism).
- **Applied consistently:** type hierarchy (big, bold, kinetic), section dividers (color blocks, not just whitespace), buttons, card hovers, status indicators (found eggs in the litter box), theme toggles — every UI element respects the palette. No element is colorless or arbitrary.
- **Dark mode parity:** the palette must work in both light and dark modes (invert brightness, keep saturation). Gen Z users *will* use dark mode; it must feel intentional, not like a checkbox feature.
- **A "vibe override" via themes:** Cat Mode and Sleepy Mode are permission to shift the palette warmly (Cat Mode = warmer, neons-brighter; Sleepy Mode = dimmed, softer, with a purr toggle). This makes theming feel rewarding, not just a setting.

### Visual patterns & typography
- **Oversized, confident type.** Header / hero type should be large, bold, and often gradient or multi-color within the brand palette. Small/thin type reads as the opposite of Gen-Z modern.
- **Kinetic / playful as default.** Type that scales, splits, or moves on scroll (tied to the "scroll choreography" skill in §2) is the signature of modern design. It makes reading itself feel like an action.
- **Consistent sticker/collage aesthetic.** If the feed is a sticker wall (per the hattiestewart.com reference), then the whole site should feel like a scrapbook — handmade, slightly off-grid, with doodles, borders, and intentional chaos. If it's a clean maximalist grid (studiofeixen style), then commit to alignment and saturation instead. Either way, commit; mixing them reads muddled.
- **Readable over everything.** No matter how bold the palette or animated the type, text must stay AA-contrast minimum. Gen Z respects design; they also expect accessibility as baseline.

### Feed visual heuristics
- **Thumbnail quality.** Cat images must be vibrant, clear, and recent-looking (pixelated memes are fine if they're *intentionally* memetic; blurry webcam crops read as low-effort). Curate aggressively.
- **Variety in form.** Portrait (a cat's face), square (a cat in a box), landscape (a cat doing something), video, GIF, text-meme. The masonry grid should *look* diverse, not repetitive. This is the abundance signal.
- **Category visual identity.** If the feed has sections (e.g. "Chonk," "Void," "Zoomies," "Loaf"), each gets a color block, an emoji, and a visual theme. Not just a heading; a *visual partition*.
- **Interactions are colorful.** Like bursts should be in the brand color; hover lifts should glow in palette; boop hearts should match. Every reaction reinforces the palette.

### Audience psychology (Gen Z / teens)
This is *why* the above matters. The target audience:
- **Values authenticity & weirdness.** Real, quirky, slightly chaotic content reads as genuine. Polished, "corporate" perfection reads as try-hard and fake.
- **Scrolls fast.** The density + variety + color + motion have to hook attention *immediately*. A muted, minimal page will lose them to TikTok in seconds.
- **Expects interactivity as standard.** They're used to every element doing something on tap/hover. A static grid, no matter how pretty, feels *old*. The egg system + microinteractions are not luxuries; they're baseline expectations.
- **Shares frequently.** One shareable, screen-recordable moment (the Nyan fly-by, a particularly chaotic physics moment, a rare absurd egg) is worth more than perfect polish. Memability > perfection.
- **Respects visual sophistication.** They *also* dislike clutter that's random vs. intentional. A chaos-maximalist palette + grid looks intentional (cool); a chaos-maximalist palette + grid with mismatched type + colors looks amateurish (cringe). Commit to your aesthetic fully.

---

---

## 3.6 Performance & pragmatic content strategy — light, fast, reactive

Modern for Gen Z also means **fast**. The site must feel responsive on first load and on every interaction, even on a mid-range phone on 4G. This section is about load strategy, not just effect choice.

### The load budget
- **Initial page load (target: <2s on mid-range 4G):** HTML, critical CSS, the egg system hooks, basic feed skeleton, and lazy-load placeholders only. Nothing heavy (physics modules, confetti libraries, big video embeds, all cat images) on the critical path.
- **Deferred (on-scroll, on-interaction, post-idle):** images, embedded media, heavy modules (Matter.js sticker mode, oneko, Lenis if not critical).
- **Randomized content loads progressively:** feed refreshes via server or client-side fetch as the user scrolls; it's never a full pre-load. Each cat loads on viewport entry.
- **Eggs are lightweight:** they fire immediately (no network call needed) or resolve fast (confetti is client-side canvas, no network). Easter eggs *feel* instant.

### Embedding vs. linking — the licensing line
Be pragmatic: **do not rebuild; do not infringe.**

**Embed only if:**
- You own the content or it's licensed for embedding (clear CC or creator permission).
- Instagram posts, TikTok videos, YouTube shorts, Twitter threads via official oEmbed APIs (free, legal, instant).
- Real user submissions or UGC (with permission and credit).
- High-quality cat photography with clear licensing or purchase.

**Link instead of embed:**
- **Purrli (purrli.com):** do not rebuild the purr generator. It's copyrighted. Instead: a toggle/button that *opens* Purrli in a new tab labeled "Open cozy purr mode" — the user chooses to visit. Or integrate via their API if they expose one (check their site).
- **Nyan Cat (nyan.cat):** do not embed the asset. Instead: a link/egg that *plays* the original site, or a text reference ("the original Nyan cat"; "want the OG? click here").
- **Licensed cat memes / commercial imagery:** always credit and link to the source, don't re-host.
- **Copyrighted videos/GIFs:** embed via YouTube/TikTok official players (free, legal, fast) rather than re-hosting.

### Content sourcing for speed & legality
1. **UGC + Reddit:** use the Reddit API to fetch cat posts from r/IllegallySmolCats, r/IllegallyBigCats, r/Cats, etc. (with credit). Cache locally. Light, fresh, legal if you credit.
2. **Unsplash / Pexels:** free, high-quality cat photography. Batch-load on first scroll; lazy-load as the user approaches.
3. **Tenor / Giphy API:** free cat GIFs via API. Fast, legal, simple. Lazy-load on-viewport.
4. **Instagram oEmbed:** fetch posts by tag (`#IllegallySmolCats`, etc.) via the Instagram Graph API (requires approval, but it's free). Embed natively — no download, no re-host, fast.
5. **TikTok / YouTube:** oEmbed for videos. Never download and re-host. Link directly.
6. **User submissions:** if you build a submission form, host images on a CDN (Cloudinary, imgix, or your own S3 + CDN). Validate, compress, and serve at multiple resolutions.

### Lazy-loading strategy
- **Images:** use native `loading="lazy"` on `<img>` tags, or the Intersection Observer API for finer control. Placeholder color or low-quality blur-up while loading.
- **Embedded media (Instagram, YouTube):** load the embed script only when the player is near the viewport.
- **Heavy modules:** use dynamic imports (in your framework — `next/dynamic` for Next.js, `React.lazy` + `Suspense` for React, etc.). Load Matter.js only when the user toggles sticker mode; load Lenis only after the first scroll; load oneko only if `(pointer: fine)`.
- **Cat content:** fetch the first N cats (e.g., 12) on initial load; fetch the next batch on scroll-near-bottom (infinite scroll or pagination). Each cat image lazy-loads on viewport entry.

### Progressive enhancement & fallbacks
- **No JavaScript?** The feed still shows (static server-rendered), interaction just doesn't. This is rare, but respectful.
- **Slow network?** Placeholders are visible immediately; real content streams in. No skeleton loaders unless you're certain they're faster than real content.
- **Reduced motion?** All heavy effects (parallax, scroll animations, physics) are toggled off. The page still feels fast and responsive; just no motion.
- **No sound?** Muted by default anyway; the site works perfectly silently.

### Example: the egg system with minimal overhead
- **Konami listener:** a 10-line event listener, no library. Fires instantly, always.
- **Type "meow":** same, no overhead. Theme toggles via a data-attribute on the body/html; CSS variables handle the visual shift.
- **Console cat:** logs on page load, zero JS cost after.
- **Rare eggs (Nyan fly-by, peeks):** a tiny throttled check in the scroll/idle listener, resolves a random number, fires a lightweight animation (CSS class + a canvas confetti call). No network, no pre-load.
- **Litter box collection:** persisted in `localStorage`, loaded on mount, no network call.

### Result: the perceived speed
On a mid-range phone on 4G, the user sees:
- **0.5s:** HTML + skeleton of the feed (the interactive hooks are ready).
- **1–2s:** Eggs are live (Konami, "meow", logo, scroll-to-bottom, console are all instant).
- **2–5s:** First 12 cat images start appearing (lazy-load).
- **On scroll:** next batch of images stream in; sticker mode is available but loads its physics module only if toggled.
- **On interaction:** any egg fires instantly (no network); sounds play (if muted off, they're pre-loaded after the first gesture); confetti is client-side.

This is "light but interactive" — the site *feels* alive from the first second, but nothing heavy blocks the initial experience.

---

## 5. Auto-inspecting the references (Playwright, stack-detection & visual recon)

**Short answer: yes, browser automation like Playwright is useful — but for *reconnaissance*, not for extracting clean implementations.** It tells you reliably *what* a site does and roughly *how it's wired*; it rarely hands you readable *how*, because production JS is bundled and minified and any canvas/WebGL is opaque.

**What automated inspection gets you (the high-value part):**
- **Library fingerprinting.** Enumerate `<script src>` tags and network requests, and probe for known globals (e.g. `window.gsap`, `Lenis`, `Matter`, `THREE`, `Locomotive`). This usually reveals the real toolchain behind an effect — often the fastest way to learn "how did they do that."
- **Visual capture.** Screenshots and screen-recordings/video of an interaction (hover, scroll, click) at specific timings — invaluable as a precise reference for easing, duration, and sequencing.
- **Structure & style.** Dump the DOM and computed styles for the one element you care about (e.g. the cursor node, a card on hover) to see layering, transforms, blend modes, and class-name hints.
- **Timing/behavior.** Drive scroll/hover programmatically and observe what changes, to reverse-engineer triggers and thresholds.
- **Accessibility tree.** Quickly see how (or whether) effects degrade and how focus is handled.

**What it can't realistically give you:**
- Readable source logic — bundles are minified; you'll see *that* GSAP runs, not the elegant timeline.
- Anything inside canvas/WebGL/shaders — pixels aren't logic.
- So: expect the *what* and the *toolset*, and re-derive the *how* yourself.

**A practical, tool-agnostic recon recipe** (Playwright is one way; browser DevTools, plus stack-detectors like Wappalyzer/BuiltWith, and any community rebuilds on GitHub, complement it):
1. Load the page; list script srcs + network requests; probe for known library globals → identify the stack.
2. Record a short video of the target interaction; step through frames to read timing/easing.
3. Snapshot the target element's DOM + computed CSS in its key states (rest, hover, active).
4. Note data-attributes / class naming and how reduced-motion is handled.
5. Translate the *idea* into this project's stack — do not copy assets or proprietary code.

> The implementing agent can run this recon itself to ground decisions before building an effect. Keep it to learning/inspiration; respect each site's terms and IP.

---

## 6. Principles (hard constraints, stack-agnostic)

Honor these however the existing stack expresses them:
- **Reduced motion:** every effect has a calm fallback (no large motion/parallax/auto-loops/shake). Eggs may still fire, quietly.
- **No render mismatches:** anything random or time-based must not differ between initial server output and the client; resolve per your framework.
- **Sound off by default:** muted until an explicit, visible toggle; audio only starts after a user gesture.
- **Mobile first for reality:** no hover-dependent core interactions; cursor effects are desktop/fine-pointer only; provide tap/drag/scroll equivalents.
- **Performance:** animate cheaply, lazy-load heavy/physics modules, protect 60fps, avoid layout shift.
- **Never annoying:** interruptive eggs (pop-ups, fly-bys) are rate-limited, dismissible, and never block content or steal focus; no effect repeats more than once per session unless opted in.
- **Nothing essential behind an egg:** discovery is a bonus layer, never a gate on content or navigation.
- **Keyboard egg listeners** never fire while the user is typing in a field.

---

## 7. Easter eggs — experience specs (the star)

Implementation is yours; here's the *experience* and *why each is modern*. Make discovery a game via a hidden **"litter box" collection** ("🐾 7 of 14 cats found"), revealing found eggs and hinting at the rest — this is what elevates eggs from gimmick to feature (the neal.fun lesson).

**Ship these five first** (cheap, classic, high delight, and they exercise the whole system — keyboard, click, scroll, persistence, console):
1. **Konami code → cat confetti.** A burst of cat-emoji/sprite confetti. *Modern:* the canonical web wink, instantly legible to the audience.
2. **Type "meow" → Cat Mode.** UI grows ears/whiskers, cursor + palette shift; reversible. *Modern:* a discoverable, toggleable "skin."
3. **Logo clicked 9× → "Nine Lives."** A playful counter, then a reward (rare cat / badge). *Modern:* achievement-style payoff.
4. **Scroll to the very bottom → secret.** A footer cat rewards reaching the end with a special card/line. *Modern:* rewards thoroughness; feels intentional.
5. **Console cat.** An ASCII cat + friendly message in the console. *Modern:* the classic dev wink.

**Then layer in:** type "zoomies" → all cats dash; late-night visit → Sleepy Mode (cozy theme + snoozing cat + optional purr); Caturday/Cat Day festive accents; idle → a cat wanders in and naps; rapid-scroll "zoomies" wobble; rare **Nyan-style fly-by** (the shareable one); edge "peek" cats; "knock it off the table" physics gag; boop-the-nose hearts (also a feed interaction).

---

## 8. Definition of "modern done"

Judge the result by experience, not checklist — but it isn't done until:
- **Content:** the feed is visibly full, with real curated cat content (not AI or generic placeholders), varied aspect ratios, and native embeds (Instagram/TikTok/YouTube, not iframes). Density signals abundance.
- **Visual cohesion:** a bold, Gen-Z-appropriate color palette is applied consistently across type, UI accents, section dividers, interactions, and theme toggles. No colorless or arbitrary elements. Palette works in light and dark mode.
- **A first-time visitor *feels* personality within seconds** (cursor, motion, reaction).
- **There's at least one **share-worthy signature moment** — a rare egg, a satisfying physics interaction, something that begs a screen record.
- **Curiosity is rewarded:** eggs exist, are *discoverable*, and are *tracked* (litter box shows "X of N found").
- **It's fully pleasant with **motion and sound off**, and smooth on a **mid-range phone**.
- **Motion is choreographed and confident** — maximalist with intent, never noisy or janky.
- **Typography is oversized and confident** — not small/thin. Type scales/moves on scroll, making reading itself feel like action.

---

## 9. Open decisions for the owner

1. **Content sourcing:** where to pull real cat content (Reddit/Instagram scrape? licensed cat-meme libraries? user-submitted? UGC community?). How current should the feed feel (refreshed daily? hourly?)?
2. **Color palette:** which of the Gen-Z-friendly palettes (see §3.5) resonates most? Or existing brand colors to work from? How bold vs. restrained?
3. **Visual aesthetic:** sticker-wall/scrapbook (hattiestewart/neal.fun vibes) or clean maximalist grid (studiofeixen vibes)? This determines typography, borders, spacing, overall hierarchy.
4. **Discovery persistence:** session-only vs. long-term (how "collectible" eggs feel).
5. **Sound assets:** sourcing/licensing for meows, purrs, SFX.
6. **Theme hooks:** does Cat Mode / Sleepy Mode plug into an existing theming system or introduce one?
7. **v1 egg set:** confirm the "core five" or swap.
8. **Sticker mode on mobile:** include the draggable physics board on touch, or desktop-only?
9. **Recon pass:** which 3–5 reference sites (from §3) are worth auto-inspecting first to ground the build?
