import Image from "next/image";

export default function Hero() {
  return (
    <section className="neko-fade-in mb-8">
      <div className="dither-panel dither-frame rounded-2xl overflow-hidden">
        <div className="px-6 py-12 sm:px-10 sm:py-16 text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-foreground/70">
            The home for cat people
          </p>
          <h1 className="font-display mt-3 text-4xl sm:text-6xl font-bold tracking-tight inline-flex items-center justify-center gap-3">
            NekoClub
            <Image
              src="/cat-cursor.svg"
              alt=""
              width={56}
              height={56}
              aria-hidden
              priority
              className="w-10 h-10 sm:w-14 sm:h-14"
            />
          </h1>
          <p className="mt-4 max-w-xl mx-auto text-foreground/75 text-base sm:text-lg">
            An AI-curated cat feed, worldwide cat news, recreated Japanese stories, games,
            legends, sounds, and breed picks — all in one cozy place.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 justify-center">
            <a
              href="/news"
              className="dither-frame inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 text-sm font-semibold rounded-md"
            >
              Read cat news →
            </a>
            <a
              href="/quiz"
              className="dither-frame inline-flex items-center gap-2 bg-surface text-foreground px-5 py-2.5 text-sm font-semibold rounded-md"
            >
              Take the cat quiz
            </a>
            <a
              href="/catdle"
              className="dither-frame inline-flex items-center gap-2 bg-surface text-foreground px-5 py-2.5 text-sm font-semibold rounded-md"
            >
              Play Catdle 🟩
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
