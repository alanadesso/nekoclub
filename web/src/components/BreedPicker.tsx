"use client";

import { useState } from "react";
import Image from "next/image";
import { BREEDS, LEVEL_NUM, type Breed, type Level } from "@/lib/breeds";
import AffiliateCard, { type AffiliateProduct } from "@/components/AffiliateCard";

type Prefs = { activity?: Level; affection?: Level; grooming?: Level };

const QUESTIONS: { key: keyof Prefs; q: string; options: { label: string; value: Level }[] }[] = [
  {
    key: "activity",
    q: "How much energy do you want?",
    options: [
      { label: "Calm & cuddly", value: "low" },
      { label: "Balanced", value: "medium" },
      { label: "Playful & active", value: "high" },
    ],
  },
  {
    key: "affection",
    q: "How affectionate?",
    options: [
      { label: "Independent", value: "low" },
      { label: "Friendly", value: "medium" },
      { label: "Velcro lap-cat", value: "high" },
    ],
  },
  {
    key: "grooming",
    q: "Grooming effort you'll do?",
    options: [
      { label: "Minimal", value: "low" },
      { label: "Some", value: "medium" },
      { label: "Happy to brush daily", value: "high" },
    ],
  },
];

const GEAR: AffiliateProduct[] = [
  { title: "Tall Cat Tree", blurb: "Climbing + scratching + a lookout perch in one.", priceHint: "$$" },
  { title: "Interactive Wand Toy", blurb: "Burns energy and builds your bond.", priceHint: "$" },
  { title: "De-shedding Brush", blurb: "Tames loose fur and hairballs.", priceHint: "$" },
];

function score(breed: Breed, prefs: Required<Prefs>): number {
  return -(["activity", "affection", "grooming"] as const).reduce(
    (sum, k) => sum + Math.abs(LEVEL_NUM[breed[k]] - LEVEL_NUM[prefs[k]]),
    0,
  );
}

function BreedCard({ breed, match }: { breed: Breed; match?: boolean }) {
  return (
    <article className="rounded-xl border border-border bg-surface overflow-hidden hover:shadow-md transition flex flex-col">
      <div className="relative aspect-video bg-black/5 dark:bg-white/5">
        {breed.image ? (
          <Image src={breed.image} alt={breed.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
        ) : (
          <div className="w-full h-full grid place-items-center text-4xl" aria-hidden>
            {breed.emoji}
          </div>
        )}
        {match && (
          <span className="absolute top-2 left-2 rounded-full bg-accent text-white text-[10px] font-semibold px-2 py-0.5">
            Top match
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col gap-1">
        <div className="flex items-center gap-1.5">
          <span aria-hidden>{breed.emoji}</span>
          <h3 className="font-semibold leading-tight">{breed.name}</h3>
        </div>
        <p className="text-[10px] uppercase tracking-wide opacity-50">{breed.origin}</p>
        <p className="text-sm opacity-75 mt-1">{breed.blurb}</p>
        <div className="flex flex-wrap gap-1.5 mt-2 text-[10px]">
          <span className="rounded-full bg-black/5 dark:bg-white/10 px-2 py-0.5">energy: {breed.activity}</span>
          <span className="rounded-full bg-black/5 dark:bg-white/10 px-2 py-0.5">affection: {breed.affection}</span>
          <span className="rounded-full bg-black/5 dark:bg-white/10 px-2 py-0.5">grooming: {breed.grooming}</span>
        </div>
        {breed.imageCredit && (
          <a href={breed.image} target="_blank" rel="noopener noreferrer" className="text-[10px] opacity-40 hover:underline w-fit mt-1">
            📷 {breed.imageCredit} · Wikimedia
          </a>
        )}
      </div>
    </article>
  );
}

export default function BreedPicker() {
  const [prefs, setPrefs] = useState<Prefs>({});
  const complete = prefs.activity && prefs.affection && prefs.grooming;

  // Always show every breed. When the picker is complete, sort best matches
  // first and badge the top 3; otherwise keep the natural order.
  const ranked = complete
    ? [...BREEDS].sort((a, b) => score(b, prefs as Required<Prefs>) - score(a, prefs as Required<Prefs>))
    : BREEDS;
  const topMatches = complete ? new Set(ranked.slice(0, 3).map((b) => b.name)) : new Set<string>();

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-3">
        {QUESTIONS.map((row) => (
          <div key={row.key}>
            <p className="font-semibold text-sm mb-2">{row.q}</p>
            <div className="flex flex-col gap-2">
              {row.options.map((o) => (
                <button
                  key={o.value}
                  onClick={() => setPrefs((p) => ({ ...p, [row.key]: o.value }))}
                  className={`rounded-lg border-2 px-3 py-2 text-sm text-left transition ${
                    prefs[row.key] === o.value ? "border-accent bg-accent/10" : "border-border hover:border-accent"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold mt-10 mb-1">
        {complete ? "Your matches, best first" : "All cat breeds"}
      </h2>
      <p className="opacity-60 mb-4 text-sm">
        {complete
          ? "Ranked to your answers — but every breed is here to browse."
          : "Browse the full line-up, or answer above to rank them to your lifestyle."}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 neko-fade-in">
        {ranked.map((b) => (
          <BreedCard key={b.name} breed={b} match={topMatches.has(b.name)} />
        ))}
      </div>

      <h2 className="text-xl font-bold mt-10 mb-1">Recommended gear</h2>
      <p className="opacity-60 mb-4 text-sm">
        Sample affiliate links — as an affiliate we may earn a commission. (Placeholders for now.)
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        {GEAR.map((g) => (
          <AffiliateCard key={g.title} product={g} />
        ))}
      </div>
    </div>
  );
}
