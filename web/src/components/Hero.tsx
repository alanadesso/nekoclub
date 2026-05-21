import Image from "next/image";

export default function Hero() {
  return (
    <section className="neko-fade-in rounded-3xl overflow-hidden mb-8 bg-gradient-to-br from-amber-100 via-pink-100 to-rose-200 border border-border">
      <div className="px-6 py-12 sm:px-10 sm:py-16 text-center">
        <p className="text-sm font-semibold tracking-wide uppercase text-accent">The home for cat people</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight inline-flex items-center justify-center gap-2">
          NekoClub
          <Image src="/cat-cursor.svg" alt="" width={44} height={44} aria-hidden priority className="w-9 h-9 sm:w-11 sm:h-11" />
        </h1>
        <p className="mt-3 max-w-xl mx-auto opacity-70">
          An AI-curated cat feed, worldwide cat news, recreated Japanese stories, games,
          legends, sounds, and breed picks — all in one cozy place.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 justify-center">
          <a
            href="/news"
            className="rounded-full bg-accent text-white px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition"
          >
            Read cat news
          </a>
          <a
            href="/quiz"
            className="rounded-full bg-surface border border-border px-5 py-2.5 text-sm font-semibold hover:shadow-md transition"
          >
            Take the cat quiz
          </a>
        </div>
      </div>
    </section>
  );
}
