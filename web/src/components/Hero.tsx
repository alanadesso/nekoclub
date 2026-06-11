import Image from "next/image";

// Sticker-wall hero: navy panel, oversized two-tone "NEKOCLUB" display type,
// rotated taped sticker accents, chunky sticker CTAs. Server component —
// nothing here needs JS; the tilt/tape flavor is pure CSS.
export default function Hero() {
  return (
    <section className="neko-fade-in mb-12 pt-4">
      <div
        className="sticker-panel relative px-6 py-14 sm:px-10 sm:py-20 text-center"
        data-tone="navy"
        // Darker shadow var so sticker CTAs read against the navy panel.
        style={{ "--sticker-shadow": "#060A1F" } as React.CSSProperties}
      >
        {/* Taped sticker accents — deliberately rotated, scrapbook-style. */}
        <span className="tape sticker-chip absolute -top-3 left-6 sm:left-10 -rotate-6 bg-secondary text-[#14215A] border-[#14215A]">
          fresh cats daily ✶
        </span>
        <span className="sticker-chip absolute -bottom-3 right-6 sm:right-10 rotate-3 bg-primary-pop text-white border-[#14215A]">
          agent-curated · est. 2026
        </span>

        <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-secondary">
          The home for cat people
        </p>
        <h1 className="kinetic-display kinetic-display--duo mt-4 inline-flex items-center justify-center gap-3 sm:gap-5">
          NekoClub
          {/* id="hero-cat": the egg engine's konami touch path (10 rapid taps). */}
          <Image
            src="/cat-cursor.svg"
            alt=""
            id="hero-cat"
            width={72}
            height={72}
            aria-hidden
            priority
            className="w-12 h-12 sm:w-[4.5rem] sm:h-[4.5rem] -rotate-6"
          />
        </h1>
        <p className="mt-5 max-w-xl mx-auto text-[#F1EFFA]/85 text-base sm:text-lg">
          An AI-curated cat feed, worldwide cat news, recreated Japanese stories, games,
          legends, sounds, and breed picks — all on one loud, happy wall.
        </p>
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <a
            href="/news"
            className="sticker-card inline-flex items-center gap-2 bg-primary-pop text-white px-6 py-3 text-sm font-bold uppercase tracking-wide"
          >
            Read cat news →
          </a>
          <a
            href="/quiz"
            className="sticker-card inline-flex items-center gap-2 bg-secondary text-[#14215A] px-6 py-3 text-sm font-bold uppercase tracking-wide"
          >
            Take the cat quiz
          </a>
          <a
            href="/catdle"
            className="sticker-card inline-flex items-center gap-2 bg-surface text-foreground px-6 py-3 text-sm font-bold uppercase tracking-wide"
          >
            Play Catdle 🟩
          </a>
        </div>
      </div>
    </section>
  );
}
