import type { Metadata } from "next";
import CatdleBoard from "@/components/CatdleBoard";
import { dayNumber, wordOfTheDay } from "@/lib/words";

export const metadata: Metadata = {
  title: "Catdle — daily cat word game",
  description: "A daily 5-letter cat-themed word game with a shareable emoji grid. New word every day.",
};

export default function CatdlePage() {
  const solution = wordOfTheDay();
  const day = dayNumber();
  return (
    <section className="flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-1">Catdle 🎮</h1>
      <p className="opacity-60 mb-6 text-sm">Guess the daily 5-letter cat word in six tries.</p>
      <CatdleBoard solution={solution} dayNumber={day} />
    </section>
  );
}
