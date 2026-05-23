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
        <h1 className="text-2xl font-bold mb-1">Cat Zodiac ✨</h1>
        <p className="opacity-60 text-sm">
          Pick a birthday — discover the cat archetype hiding inside the star
          sign. Pure fun, zero astrology.
        </p>
      </header>

      <ZodiacFinder />
    </section>
  );
}
