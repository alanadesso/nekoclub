import type { Metadata } from "next";
import Image from "next/image";
import { BIG_CATS, CONSERVATION_ORGS, type BigCat } from "@/lib/bigCats";

export const metadata: Metadata = {
  title: "Big Cats & Conservation — lions, tigers, snow leopards, pumas",
  description:
    "Twenty wild feline species — from the iconic lion and tiger to the obscure sand cat, Pallas's cat, fishing cat and margay. Plus a dozen reputable conservation charities.",
};

const STATUS_META: Record<BigCat["status"], string> = {
  "Least Concern": "bg-success/15 text-success border border-success",
  Vulnerable: "bg-warning/15 text-warning border border-warning",
  "Near Threatened": "bg-warning/15 text-warning border border-warning",
  Endangered: "bg-danger/15 text-danger border border-danger",
  "Critically Endangered": "bg-danger/20 text-danger border-2 border-danger",
};

function BigCatCard({ cat }: { cat: BigCat }) {
  return (
    <article className="dither-frame rounded-md bg-surface overflow-hidden flex flex-col">
      {cat.image && (
        <div className="relative aspect-[4/3] bg-surface-2 border-b-2 border-border">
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
          <h3 className="font-display font-bold text-xl leading-tight">{cat.name}</h3>
          <span
            className={`font-mono text-[10px] font-semibold uppercase tracking-[0.14em] rounded-sm px-2 py-0.5 whitespace-nowrap ${STATUS_META[cat.status]}`}
          >
            {cat.status}
          </span>
        </div>
        <p className="font-mono text-xs italic text-foreground/65">{cat.scientific}</p>
        <p className="font-mono text-xs text-foreground/65">
          {cat.weightKg} · {cat.range}
        </p>
        <p className="text-sm text-foreground/80 mt-1">{cat.blurb}</p>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/55 font-semibold mb-1 mt-1">
            Threats
          </p>
          <ul className="text-xs text-foreground/70 list-disc pl-5">
            {cat.threats.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <p className="font-mono text-xs italic text-foreground/65 mt-1">💡 {cat.cool_fact}</p>
        {cat.imageCredit && (
          <a
            href={cat.imageHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] text-foreground/45 hover:underline mt-1 w-fit"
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
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Big Cats & Conservation 🐅
        </p>
        <h1 className="font-display text-3xl font-bold mb-2">Twenty wild Felidae</h1>
        <p className="text-foreground/70 text-sm">
          The Felidae family is bigger than you think — twenty wild species,
          from the king of the savannah to a 1.5 kg sand cat that lives in
          deserts.
        </p>
      </header>

      <div>
        <h2 className="font-display text-2xl font-semibold mb-4">Species</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BIG_CATS.map((c) => (
            <BigCatCard key={c.scientific} cat={c} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-display text-2xl font-semibold mb-4">Where to support them</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CONSERVATION_ORGS.map((o) => (
            <li
              key={o.name}
              className="dither-frame rounded-md bg-surface p-4 flex flex-col gap-1"
            >
              <div className="flex items-start justify-between gap-2">
                <a
                  href={o.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display font-semibold text-primary hover:underline"
                >
                  {o.name} →
                </a>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/60 whitespace-nowrap">
                  {o.region}
                </span>
              </div>
              <p className="text-sm text-foreground/75">{o.focus}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
