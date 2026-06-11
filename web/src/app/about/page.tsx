import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nekoclub.vercel.app";

export const metadata: Metadata = {
  title: "About NekoClub — the AI-curated cat hub",
  description:
    "How NekoClub works: Python agents fetch from licensed APIs, score content, and write original cat news. The pipeline, the stack, and how to say hello.",
  openGraph: {
    title: "About NekoClub",
    description:
      "NekoClub is an AI-curated cat content hub. Learn how the agent pipeline works.",
    type: "website",
    url: `${SITE_URL}/about`,
  },
};

const PIPELINE_STEPS = [
  {
    step: "01",
    label: "Scout",
    emoji: "🔍",
    description:
      "A Python agent fetches fresh content from licensed public APIs — TheCatAPI (keyless), YouTube channel RSS feeds, Reddit cat subs (official OAuth), Giphy GIFs, plus curated TikTok, Instagram and Pinterest embeds. It stores each item in a committed SQLite database with full author and permalink credit. No scraping. No re-hosting.",
  },
  {
    step: "02",
    label: "Judge",
    emoji: "⚖️",
    description:
      "Every new item goes through a second agent that scores it on viral potential (0–100) and family-friendliness, then writes an original AI title (≤ 8 words) and blurb (≤ 200 chars). Items marked unsafe are excluded from the feeds entirely.",
  },
  {
    step: "03",
    label: "Japan",
    emoji: "🇯🇵",
    description:
      "A dedicated agent finds a Japanese cat-blog post via RSS, translates it as raw material, then rewrites a fully original English article that cites and links the source. The site never republishes verbatim translations.",
  },
  {
    step: "04",
    label: "News",
    emoji: "📰",
    description:
      "The news agent searches Google News RSS across multiple cat-related queries — cats, kittens, cat rescue, cat adoption, cat science, and more — and writes original headlines and summaries. Distressing content (cruelty, death, abuse) is filtered out; only wholesome stories reach the News Desk. Every story links back to the original source.",
  },
  {
    step: "05",
    label: "Build",
    emoji: "🏗️",
    description:
      "The Next.js app reads the SQLite database at build time and prerenders static pages. No database queries at request time. A commit-and-push is all it takes to publish a content refresh.",
  },
];

const SECTION_GUIDE = [
  {
    href: "/",
    emoji: "📸",
    title: "Photo Wall",
    blurb:
      "Top-scored cat photos from TheCatAPI, Reddit, Giphy and more — masonry layout with author credits, boop hearts and sticker mode.",
  },
  {
    href: "/videos",
    emoji: "🎬",
    title: "Videos",
    blurb:
      "Embedded YouTube, TikTok and Instagram cat clips, AI-scored and curated.",
  },
  {
    href: "/news",
    emoji: "📰",
    title: "News Desk",
    blurb:
      "Worldwide cat news found via Google News, rewritten as original wholesome briefs — always linking the source.",
  },
  {
    href: "/japan",
    emoji: "🇯🇵",
    title: "Japan Corner",
    blurb:
      "One Japanese cat blog post, recreated as an original English write-up that credits and links the original author.",
  },
  {
    href: "/breeds",
    emoji: "🐈",
    title: "Breed Picker",
    blurb:
      "Interactive guide to 60+ domestic cat breeds — traits, temperament and care notes.",
  },
  {
    href: "/tools",
    emoji: "🧰",
    title: "Cat Tools",
    blurb:
      "Calculators and helpers for cat parents: cost estimator, kitten growth tracker, vaccination schedule, first-aid quick reference and more.",
  },
  {
    href: "/culture",
    emoji: "🏛️",
    title: "Culture Hub",
    blurb:
      "Cats in art, history, science, music, film and mythology — plus idioms, the big cats, and the feline calendar.",
  },
  {
    href: "/gear",
    emoji: "🛍️",
    title: "Gear Shelf",
    blurb:
      "22 staff-picked products across toys, litter, food and tech — with real product links and an honest affiliate disclosure.",
  },
  {
    href: "/catdle",
    emoji: "🟩",
    title: "Catdle",
    blurb:
      "Daily cat-themed Wordle. Six guesses to name a cat-related word; share your grid with one tap.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About NekoClub",
  description:
    "NekoClub is an AI-curated cat content hub. Python agents scout licensed APIs, score content and write original news summaries; a Next.js app prerenders the result at build time.",
  url: `${SITE_URL}/about`,
  mainEntity: {
    "@type": "WebSite",
    name: "NekoClub",
    url: SITE_URL,
    description: "An agent-curated cat content and information hub.",
  },
};

export default function AboutPage() {
  return (
    <section className="flex flex-col gap-12">
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(jsonLd).replace(/</g, "\\u003c")}
      </script>

      {/* Header */}
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          About ℹ️
        </p>
        <h1 className="font-display mb-3">What is NekoClub?</h1>
        <p className="text-foreground/75 max-w-2xl leading-relaxed">
          NekoClub is an AI-curated cat content and information hub. Python agents
          run nightly, fetching fresh cat content from licensed public APIs,
          scoring it for quality and safety, and writing original summaries and
          articles. A Next.js app reads the results at build time and renders a
          static, fast site — no database queries, no paywalls, just cats.
        </p>
      </header>

      {/* Pipeline */}
      <div>
        <h2 className="font-display text-xl font-bold mb-1">
          How the curation pipeline works
        </h2>
        <p className="text-sm text-foreground/65 mb-5">
          Every item on NekoClub passed through at least two AI review stages
          before you saw it. Here&rsquo;s the honest sequence.
        </p>
        <ol className="flex flex-col gap-4">
          {PIPELINE_STEPS.map((s) => (
            <li key={s.step} className="sticker-card rounded-md bg-surface p-5 flex gap-4">
              <div className="shrink-0 font-mono text-xs text-foreground/50 pt-0.5 w-6 text-right">
                {s.step}
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 font-display font-bold text-base">
                  <span aria-hidden>{s.emoji}</span>
                  {s.label}
                </div>
                <p className="text-sm text-foreground/75 leading-relaxed">
                  {s.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-foreground/50 font-mono">
          All LLM calls go through the Adesso AI Hub (OpenAI-compatible) and are
          traced in Langfuse. No model ever sees your data — the pipeline only reads
          from public APIs.
        </p>
      </div>

      {/* Section guide */}
      <div>
        <h2 className="font-display text-xl font-bold mb-1">
          What&rsquo;s on the site
        </h2>
        <p className="text-sm text-foreground/65 mb-5">
          A quick tour of the main areas.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SECTION_GUIDE.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                className="sticker-card rounded-md bg-surface p-4 flex flex-col gap-1.5 h-full hover:bg-primary/5 transition"
              >
                <span className="text-2xl" aria-hidden>
                  {s.emoji}
                </span>
                <span className="font-display text-base font-semibold leading-tight">
                  {s.title}
                </span>
                <p className="text-sm text-foreground/70">{s.blurb}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Easter egg teaser */}
      <div className="sticker-panel rounded-md p-6" data-tone="navy">
        <h2 className="font-display text-lg font-bold mb-2">
          🐾 There are secrets hidden around the site
        </h2>
        <p className="text-sm opacity-80 leading-relaxed max-w-xl">
          NekoClub has a layered easter-egg system — little surprises tucked into
          everyday interactions. Some are triggered by what you type, some by what
          you click, and some reveal themselves only if you look very carefully. A
          hidden page tracks what you&rsquo;ve found. No spoilers here, but if
          you&rsquo;re curious: start with the sounds.
        </p>
      </div>

      {/* Tech stack (brief) */}
      <div>
        <h2 className="font-display text-xl font-bold mb-3">
          The stack (briefly)
        </h2>
        <ul className="grid gap-2 sm:grid-cols-2 text-sm text-foreground/75">
          {[
            ["Agents", "Python 3.12 + uv · LangChain · Pydantic · feedparser · httpx"],
            ["LLM", "Adesso AI Hub (OpenAI-compatible) · traced via Langfuse"],
            ["Database", "SQLite — committed to git; never a live service"],
            ["Web", "Next.js 16 · TypeScript · Tailwind v4 · better-sqlite3"],
            ["Deploy", "Vercel — auto-deploys from main on every db commit"],
            ["Content rules", "Embeds + licensed APIs only · no scraping · always link out"],
          ].map(([label, detail]) => (
            <li key={label} className="flex flex-col gap-0.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/50">
                {label}
              </span>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Contact */}
      <div className="sticker-card rounded-md bg-surface p-5 flex flex-col gap-3">
        <h2 className="font-display text-lg font-bold">Say hello</h2>
        <p className="text-sm text-foreground/75">
          NekoClub is an open-source proof-of-concept. Bug reports, ideas and
          contributions are welcome on GitHub.
        </p>
        <a
          href="https://github.com/alanadesso/nekoclub"
          target="_blank"
          rel="noopener noreferrer"
          className="sticker-chip w-fit font-semibold bg-primary text-white border-primary hover:bg-primary/90 transition"
        >
          GitHub → alanadesso/nekoclub
        </a>
      </div>
    </section>
  );
}
