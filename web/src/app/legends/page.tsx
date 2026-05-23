import type { Metadata } from "next";
import LegendCard from "@/components/LegendCard";
import { LEGENDS } from "@/lib/legends";

export const metadata: Metadata = {
  title: "Cat Legends & Culture — myth, memes & famous cats",
  description:
    "Famous cats through history and pop culture: Bastet and maneki-neko, internet stars like Maru and Grumpy Cat, the Cats musical, and cartoon icons from Garfield to Tom.",
};

export default function LegendsPage() {
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">Legends &amp; Culture</p>
      <h1 className="font-display text-3xl font-bold mb-2">Gods, memes &amp; cartoon icons 🏛️</h1>
      <p className="text-sm text-foreground/70 mb-8">
        Cats have been gods, memes, record-holders, and cartoon icons. A quick tour.
      </p>
      <div className="flex flex-col gap-10">
        {LEGENDS.map((cat) => (
          <div key={cat.title}>
            <h2 className="font-display text-xl font-semibold mb-3">
              <span aria-hidden>{cat.emoji}</span> {cat.title}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cat.items.map((l) => (
                <LegendCard key={l.name} legend={l} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
