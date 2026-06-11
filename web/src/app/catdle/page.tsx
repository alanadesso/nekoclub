import type { Metadata } from "next";
import CatdleBoard from "@/components/CatdleBoard";
import { dayNumber, wordOfTheDay } from "@/lib/words";

export const metadata: Metadata = {
  title: "Catdle — daily cat word game",
  description: "A daily 5-letter cat-themed word game with a shareable emoji grid. New word every day.",
  openGraph: {
    title: "Catdle 🟩 — the daily cat word game",
    description:
      "Six tries, five letters, one cat word a day. Share your emoji grid and make your group chat suffer.",
    type: "website",
  },
};

export default function CatdlePage() {
  const solution = wordOfTheDay();
  const day = dayNumber();
  return (
    <section className="flex flex-col items-center">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">Daily Word Game</p>
      <h1 className="font-display mb-2">Catdle 🎮</h1>
      <p className="text-sm text-foreground/70 mb-6">Guess the daily 5-letter cat word in six tries.</p>
      <CatdleBoard solution={solution} dayNumber={day} />
    </section>
  );
}
