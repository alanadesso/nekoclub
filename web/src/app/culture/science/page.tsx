import type { Metadata } from "next";
import { SCIENCE_FACTS, type ScienceFact } from "@/lib/catScience";

export const metadata: Metadata = {
  title: "Cats in Science — purr frequencies, righting reflex, papillae",
  description:
    "Why do cats purr at 25-150 Hz, always land on their feet, taste no sweetness, glow at night and dominate Toxoplasma's life cycle? Twenty original-blurb cat-science explainers with reputable sources.",
};

const CAT_LABELS: Record<ScienceFact["category"], { label: string; emoji: string }> = {
  anatomy: { label: "Anatomy", emoji: "🦴" },
  behaviour: { label: "Behaviour", emoji: "🐾" },
  genetics: { label: "Genetics", emoji: "🧬" },
  physics: { label: "Physics", emoji: "🪐" },
  "thought-experiment": { label: "Thought experiment", emoji: "🧠" },
  disease: { label: "Disease", emoji: "🦠" },
};

export default function SciencePage() {
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
        Cats in Science 🔬
      </p>
      <h1 className="font-display text-3xl font-bold mb-2">Twenty things cats teach us</h1>
      <p className="text-foreground/70 mb-6 text-sm">
        Purring physics, vestibular engineering, terminal velocity, and the
        limits of quantum imagination.
      </p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SCIENCE_FACTS.map((f) => {
          const meta = CAT_LABELS[f.category];
          return (
            <li
              key={f.topic}
              className="dither-frame rounded-md bg-surface p-4 flex flex-col gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-lg font-semibold leading-tight">{f.topic}</h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/60 whitespace-nowrap">
                  {meta.emoji} {meta.label}
                </span>
              </div>
              {f.number && (
                <p className="font-mono text-primary font-bold text-lg">{f.number}</p>
              )}
              <p className="text-sm text-foreground/80">{f.fact}</p>
              {f.source_url && (
                <a
                  href={f.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-primary hover:underline mt-auto pt-1"
                >
                  Source →
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
