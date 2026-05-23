import type { Metadata } from "next";
import Image from "next/image";
import { CAT_MEANINGS, type CatMeaning } from "@/lib/meaningsOfCat";

export const metadata: Metadata = {
  title: "The Many Meanings of CAT — scan, scan, cable, scan",
  description:
    "Is it about a cat? CAT scan (CT), Caterpillar Inc., the cat Unix command, Cat 5/6 cable, Schrödinger's cat, catamaran, cat bond, cat o' nine tails — thirty terms with the same three letters.",
};

const CAT_LABELS: Record<CatMeaning["category"], { label: string; emoji: string }> = {
  tech: { label: "Tech", emoji: "💻" },
  science: { label: "Science", emoji: "🔬" },
  engineering: { label: "Engineering", emoji: "⚙️" },
  finance: { label: "Finance", emoji: "💵" },
  transport: { label: "Transport", emoji: "🚤" },
  language: { label: "Language", emoji: "🗣️" },
  culture: { label: "Culture", emoji: "🎭" },
  animal: { label: "Actual cat", emoji: "🐱" },
};

function MeaningCard({ entry }: { entry: CatMeaning }) {
  const meta = CAT_LABELS[entry.category];
  return (
    <article className="rounded-xl border border-border bg-surface overflow-hidden flex flex-col">
      {entry.image && (
        <div className="relative aspect-[4/3] bg-black/5 dark:bg-white/5">
          <Image
            src={entry.image}
            alt={entry.term}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain"
          />
        </div>
      )}
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-tight">{entry.term}</h3>
          <span className="text-[11px] uppercase tracking-wide opacity-60 whitespace-nowrap">
            {meta.emoji} {meta.label}
          </span>
        </div>
        <p className="text-sm opacity-75">{entry.blurb}</p>
        <p
          className={`text-xs font-semibold ${
            entry.isActuallyCat ? "text-accent" : "opacity-50"
          }`}
        >
          {entry.isActuallyCat
            ? "✅ Actually about the animal"
            : "❌ Not actually a cat"}
        </p>
        {entry.fun_fact && (
          <p className="text-xs italic opacity-65 mt-1">{entry.fun_fact}</p>
        )}
        {entry.imageCredit && (
          <a
            href={entry.imageHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] opacity-40 hover:underline mt-1 w-fit"
          >
            Photo: {entry.imageCredit}
          </a>
        )}
      </div>
    </article>
  );
}

export default function MeaningsPage() {
  return (
    <section>
      <h1 className="text-2xl font-bold mb-1">The Many Meanings of CAT 🧠</h1>
      <p className="opacity-60 mb-6 text-sm">
        Thirty terms that share three letters. Pop quiz: which are about the
        animal, and which are just a coincidence of cabling?
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CAT_MEANINGS.map((m) => (
          <MeaningCard key={m.term} entry={m} />
        ))}
      </div>
    </section>
  );
}
