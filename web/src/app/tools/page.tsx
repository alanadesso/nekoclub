import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cat Tools — calculators, checkers & helpers",
  description:
    "Everything you need to take care of a cat: cost calculator, kitten growth tracker, pregnancy timeline, vaccination schedule, first-aid reference, adoption finder, and cat-café locator.",
};

const TOOLS = [
  {
    href: "/cat-years",
    emoji: "🎂",
    title: "Cat Years Calculator",
    blurb: "Convert age in cat years to human years and see the life stage.",
  },
  {
    href: "/can-cats-eat",
    emoji: "🍽️",
    title: "Can Cats Eat This?",
    blurb: "Safety checker for common foods — plus an AI lookup for anything else.",
  },
  {
    href: "/plants",
    emoji: "🌿",
    title: "Cat-Safe Plants & Toxins",
    blurb: "Which houseplants, flowers and oils are dangerous to cats.",
  },
  {
    href: "/tools/food-cost",
    emoji: "💸",
    title: "Food & Litter Cost Calculator",
    blurb: "How much does owning a cat actually cost per year?",
  },
  {
    href: "/tools/kitten-growth",
    emoji: "🍼",
    title: "Kitten Growth Tracker",
    blurb: "Expected weight by week + daily calorie guideline.",
  },
  {
    href: "/tools/pregnancy",
    emoji: "🤰",
    title: "Cat Pregnancy Timeline",
    blurb: "Gestation calculator + the 8 stages of feline pregnancy.",
  },
  {
    href: "/tools/vaccinations",
    emoji: "💉",
    title: "Vaccinations & Deworming",
    blurb: "A typical schedule from 6 weeks through annual boosters.",
  },
  {
    href: "/tools/first-aid",
    emoji: "🚨",
    title: "Cat First-Aid",
    blurb: "Quick steps for choking, bleeding, heatstroke, seizure, poisoning.",
  },
  {
    href: "/tools/adoption",
    emoji: "🏠",
    title: "Adoption Finder",
    blurb: "Start places for finding an adoptable cat near you.",
  },
  {
    href: "/tools/cat-cafe-finder",
    emoji: "☕",
    title: "Cat-Café Finder",
    blurb: "Curated list of famous cat cafés worldwide.",
  },
  {
    href: "/body-language",
    emoji: "🐾",
    title: "Body Language Decoder",
    blurb: "What tails, ears, eyes and posture are really saying.",
  },
  {
    href: "/sounds",
    emoji: "🔊",
    title: "Cat Sounds",
    blurb: "Synthesised purrs, meows and chirps — no audio files needed.",
  },
];

export default function ToolsHub() {
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
        Cat Tools 🧰
      </p>
      <h1 className="font-display text-3xl font-bold mb-2">Calculators & checkers</h1>
      <p className="text-foreground/70 mb-6 text-sm">
        Calculators, safety checkers and helpers — everything we&rsquo;ve built
        for cat parents.
      </p>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((t) => (
          <li key={t.href}>
            <a
              href={t.href}
              className="dither-frame rounded-md bg-surface p-4 flex flex-col gap-1.5 h-full hover:bg-primary/5 transition"
            >
              <span className="text-2xl" aria-hidden>
                {t.emoji}
              </span>
              <span className="font-display text-lg font-semibold leading-tight">{t.title}</span>
              <p className="text-sm text-foreground/70">{t.blurb}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
