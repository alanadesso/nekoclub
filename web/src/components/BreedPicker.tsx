"use client";

import { useState } from "react";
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

export default function BreedPicker() {
  const [prefs, setPrefs] = useState<Prefs>({});
  const complete = prefs.activity && prefs.affection && prefs.grooming;

  const matches = complete
    ? [...BREEDS].sort((a, b) => score(b, prefs as Required<Prefs>) - score(a, prefs as Required<Prefs>)).slice(0, 3)
    : [];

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

      {complete && (
        <div className="mt-10 neko-fade-in">
          <h2 className="text-xl font-bold mb-3">Your top matches</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {matches.map((b) => (
              <article key={b.name} className="rounded-xl border border-border bg-surface p-4 hover:shadow-md transition">
                <div className="text-3xl" aria-hidden>
                  {b.emoji}
                </div>
                <h3 className="font-semibold mt-1">{b.name}</h3>
                <p className="text-[10px] uppercase tracking-wide opacity-50">{b.origin}</p>
                <p className="text-sm opacity-75 mt-1">{b.blurb}</p>
                <div className="flex gap-1.5 mt-2 text-[10px]">
                  <span className="rounded-full bg-black/5 px-2 py-0.5">energy: {b.activity}</span>
                  <span className="rounded-full bg-black/5 px-2 py-0.5">affection: {b.affection}</span>
                </div>
              </article>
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
      )}
    </div>
  );
}
