import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Games — Catdle, cat quiz, random cat spinner",
  description:
    "Play NekoClub's cat-themed games: Catdle (daily 5-letter Wordle), the cat trivia quiz, and a random cat content spinner.",
};

type GameCard = {
  href: string;
  emoji: string;
  title: string;
  blurb: string;
  badge?: string;
};

const GAMES: GameCard[] = [
  {
    href: "/catdle",
    emoji: "🟩",
    title: "Catdle",
    blurb:
      "A daily 5-letter cat-themed Wordle. Guess the cat word in six tries; share your emoji grid.",
    badge: "Daily",
  },
  {
    href: "/quiz",
    emoji: "❓",
    title: "Cat Quiz",
    blurb:
      "Trivia + a 'which cat are you?' personality quiz. Both randomised, both shareable.",
    badge: "Replayable",
  },
  {
    href: "/random",
    emoji: "🎲",
    title: "Random cat spinner",
    blurb:
      "One click and you get a random brand, legend, breed, idiom, big cat or holiday — serendipitous browsing.",
    badge: "Spin to win",
  },
];

const COMING_SOON: { emoji: string; title: string; blurb: string }[] = [
  { emoji: "🧠", title: "Cat memory match", blurb: "Flip cards, find matching cat photos." },
  { emoji: "🔢", title: "Cat 2048", blurb: "The classic puzzle, with kittens instead of numbers." },
  { emoji: "📅", title: "Daily cat trivia streak", blurb: "One question a day, build a streak." },
];

export default function GamesHub() {
  return (
    <section className="flex flex-col gap-10">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Games 🎮
        </p>
        <h1 className="font-display text-3xl font-bold mb-2">NekoClub games hub</h1>
        <p className="text-foreground/70 text-sm max-w-xl">
          Light, cat-themed games. No accounts, no leaderboards — just something fun to click on
          while your real cat naps on the keyboard.
        </p>
      </header>

      <div>
        <h2 className="font-display text-2xl font-semibold mb-3">Play now</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((g) => (
            <li key={g.href}>
              <a
                href={g.href}
                className="dither-frame group block h-full rounded-md bg-surface p-5 hover:bg-primary/5 hover:border-primary transition"
              >
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <div className="flex items-baseline gap-2">
                    <span aria-hidden className="text-2xl">{g.emoji}</span>
                    <span className="font-display text-lg font-semibold text-foreground group-hover:text-primary">
                      {g.title}
                    </span>
                  </div>
                  {g.badge && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/60 whitespace-nowrap">
                      {g.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm text-foreground/75">{g.blurb}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="font-display text-2xl font-semibold mb-3">Coming soon</h2>
        <ul className="grid gap-3 sm:grid-cols-3 text-sm">
          {COMING_SOON.map((c) => (
            <li
              key={c.title}
              className="dither-frame rounded-md bg-surface-2 p-4 opacity-70"
            >
              <div className="flex items-baseline gap-2 mb-1">
                <span aria-hidden className="text-lg">{c.emoji}</span>
                <span className="font-display font-semibold">{c.title}</span>
              </div>
              <p className="text-xs text-foreground/65">{c.blurb}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
