import type { Metadata } from "next";
import Image from "next/image";
import { BIG_CATS, CONSERVATION_ORGS, type BigCat } from "@/lib/bigCats";

export const metadata: Metadata = {
  title: "Big Cats & Conservation — lions, tigers, snow leopards, pumas",
  description:
    "Twenty wild feline species — from the iconic lion and tiger to the obscure sand cat, Pallas's cat, fishing cat and margay. Plus a dozen reputable conservation charities.",
};

const STATUS_META: Record<BigCat["status"], string> = {
  "Least Concern": "bg-green-500/15 text-green-700 dark:text-green-300",
  Vulnerable: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  "Near Threatened": "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  Endangered: "bg-red-500/15 text-red-700 dark:text-red-300",
  "Critically Endangered": "bg-red-600/20 text-red-700 dark:text-red-300",
};

function BigCatCard({ cat }: { cat: BigCat }) {
  return (
    <article className="rounded-xl border border-border bg-surface overflow-hidden flex flex-col">
      {cat.image && (
        <div className="relative aspect-[4/3] bg-black/5 dark:bg-white/5">
          <Image
            src={cat.image}
            alt={cat.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-lg leading-tight">{cat.name}</h3>
          <span
            className={`text-[10px] font-semibold uppercase tracking-wide rounded-full px-2 py-0.5 whitespace-nowrap ${STATUS_META[cat.status]}`}
          >
            {cat.status}
          </span>
        </div>
        <p className="text-xs italic opacity-65">{cat.scientific}</p>
        <p className="text-xs opacity-65">
          {cat.weightKg} · {cat.range}
        </p>
        <p className="text-sm opacity-80 mt-1">{cat.blurb}</p>
        <div>
          <p className="text-xs uppercase tracking-wide opacity-50 font-semibold mb-1 mt-1">
            Threats
          </p>
          <ul className="text-xs opacity-70 list-disc pl-5">
            {cat.threats.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <p className="text-xs italic opacity-65 mt-1">💡 {cat.cool_fact}</p>
        {cat.imageCredit && (
          <a
            href={cat.imageHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] opacity-40 hover:underline mt-1 w-fit"
          >
            Photo: {cat.imageCredit}
          </a>
        )}
      </div>
    </article>
  );
}

export default function BigCatsPage() {
  return (
    <section className="flex flex-col gap-10">
      <header>
        <h1 className="text-2xl font-bold mb-1">Big Cats & Conservation 🐅</h1>
        <p className="opacity-60 text-sm">
          The Felidae family is bigger than you think — twenty wild species,
          from the king of the savannah to a 1.5 kg sand cat that lives in
          deserts.
        </p>
      </header>

      <div>
        <h2 className="text-xl font-bold mb-4">Species</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BIG_CATS.map((c) => (
            <BigCatCard key={c.scientific} cat={c} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">Where to support them</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CONSERVATION_ORGS.map((o) => (
            <li
              key={o.name}
              className="rounded-xl border border-border bg-surface p-4 flex flex-col gap-1"
            >
              <div className="flex items-start justify-between gap-2">
                <a
                  href={o.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent hover:underline"
                >
                  {o.name} →
                </a>
                <span className="text-[11px] uppercase tracking-wide opacity-60 whitespace-nowrap">
                  {o.region}
                </span>
              </div>
              <p className="text-sm opacity-75">{o.focus}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
