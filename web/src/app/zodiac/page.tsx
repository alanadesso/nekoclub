import type { Metadata } from "next";
import ZodiacFinder from "@/components/ZodiacFinder";

export const metadata: Metadata = {
  title: "Cat Zodiac — your cat's star sign archetype",
  description:
    "Pick a birthday to discover your cat's Western and Japanese zodiac archetype — playful descriptions of which feline personality matches each sign.",
};

export default function ZodiacPage() {
  return (
    <section className="flex flex-col gap-6">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">Cat Zodiac</p>
        <h1 className="font-display text-3xl font-bold mb-2">Your cat&apos;s star-sign archetype ✨</h1>
        <p className="text-sm text-foreground/70">
          Pick a birthday — discover the cat archetype hiding inside the star
          sign. Pure fun, zero astrology.
        </p>
      </header>

      <ZodiacFinder />
    </section>
  );
}
