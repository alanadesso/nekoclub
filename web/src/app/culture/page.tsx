import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cats Everywhere — culture, wordplay & the many meanings of CAT",
  description:
    "The cat is everywhere — in our idioms, our paintings, our music, our cabinets, our space programs, and our thought experiments. Dive into nine cat-culture mini-pages.",
};

const SECTIONS = [
  {
    href: "/culture/idioms",
    emoji: "💬",
    title: "Idioms & cat-ymology",
    blurb:
      "Cat nap, cat's eye, cat burglar, herding cats — where 30+ cat phrases come from, including a few non-English ones.",
  },
  {
    href: "/culture/meanings",
    emoji: "🧠",
    title: "The many meanings of CAT",
    blurb:
      "CAT scan, Caterpillar Inc., Cat 5 cable, Schrödinger's cat, catamaran. When is “cat” actually about a cat?",
  },
  {
    href: "/culture/famous",
    emoji: "⭐",
    title: "Famous cats in history",
    blurb:
      "Larry, Tama, Choupette, Unsinkable Sam, Trim, Félicette (first cat in space), Bob, Stubbs, Towser.",
  },
  {
    href: "/culture/science",
    emoji: "🔬",
    title: "Cats in science",
    blurb:
      "Purr frequencies, righting reflex, tongue papillae, vision, the sex-linked orange gene — what cats teach us.",
  },
  {
    href: "/culture/art",
    emoji: "🎨",
    title: "Cats in art & literature",
    blurb:
      "Louis Wain, Steinlen's Chat Noir, Kuniyoshi's ukiyo-e cats, T.S. Eliot, Sōseki's I Am a Cat, Murakami.",
  },
  {
    href: "/culture/music",
    emoji: "🎵",
    title: "Cat music jukebox",
    blurb:
      "The Lovecats, Year of the Cat, Honky Cat, Stray Cat Strut, Memory, Aristocats — and Cat Stevens, Cat Power, Doja Cat.",
  },
  {
    href: "/culture/screen",
    emoji: "🎬",
    title: "Cats on screen",
    blurb:
      "Aristocats, Puss in Boots, The Lion King, Kedi, Keanu, Tiger King — a quick film & TV directory.",
  },
  {
    href: "/culture/big-cats",
    emoji: "🐅",
    title: "Big cats & conservation",
    blurb:
      "Lions, tigers, snow leopards, jaguars, cheetahs — and the charities working to keep them around.",
  },
  {
    href: "/culture/calendar",
    emoji: "📆",
    title: "Cat calendar",
    blurb:
      "International Cat Day (Aug 8), Black Cat Appreciation Day, Caturday — when to celebrate, and why.",
  },
];

export default function CultureHub() {
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
        Cats Everywhere 🌍
      </p>
      <h1 className="font-display text-3xl font-bold mb-2">Nine rabbit holes</h1>
      <p className="text-foreground/70 mb-6 text-sm">
        Cats are absolutely everywhere — in our language, our paintings, our
        music, our science, our naval history, and yes, in heavy machinery.
        Nine little rabbit holes to fall down.
      </p>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SECTIONS.map((s) => (
          <li key={s.href}>
            <a
              href={s.href}
              className="dither-frame rounded-md bg-surface p-4 flex flex-col gap-1.5 h-full hover:bg-primary/5 transition"
            >
              <span className="text-2xl" aria-hidden>
                {s.emoji}
              </span>
              <span className="font-display text-lg font-semibold leading-tight">{s.title}</span>
              <p className="text-sm text-foreground/70">{s.blurb}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
