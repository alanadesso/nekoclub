"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BREEDS, LEVEL_NUM, type Breed, type Level } from "@/lib/breeds";
import AffiliateCard from "@/components/AffiliateCard";
import { CAT_PRODUCTS } from "@/lib/products";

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

const GEAR = CAT_PRODUCTS.slice(3, 6);

function score(breed: Breed, prefs: Required<Prefs>): number {
  return -(["activity", "affection", "grooming"] as const).reduce(
    (sum, k) => sum + Math.abs(LEVEL_NUM[breed[k]] - LEVEL_NUM[prefs[k]]),
    0,
  );
}

function BreedCard({ breed, match }: { breed: Breed; match?: boolean }) {
  // Short teaser for the card — first sentence of the description
  const teaser = breed.description.split(". ")[0] + ".";
  return (
    <Link href={`/breeds/${breed.slug}`} className="block">
      <article className="sticker-card rounded-md bg-surface overflow-hidden flex flex-col h-full hover:bg-primary/5 transition-colors">
        <div className="relative aspect-[4/3] bg-surface-2 border-b-2 border-border">
          {breed.imageUrl ? (
            // object-contain shows the whole cat (no cropping); neutral box keeps cards even.
            <Image
              src={breed.imageUrl}
              alt={breed.name}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-contain"
            />
          ) : (
            <div className="w-full h-full grid place-items-center text-4xl" aria-hidden>
              {breed.emoji}
            </div>
          )}
          {match && (
            <span className="absolute top-2 left-2 font-mono uppercase tracking-[0.14em] rounded-sm bg-primary text-white text-[10px] font-semibold px-2 py-0.5 border-2 border-border">
              Top match
            </span>
          )}
        </div>
        <div className="p-4 flex flex-col gap-1">
          <div className="flex items-center gap-1.5">
            <span aria-hidden>{breed.emoji}</span>
            <h3 className="font-display text-base font-semibold leading-tight">{breed.name}</h3>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/55">{breed.origin}</p>
          <p className="text-sm text-foreground/75 mt-1 line-clamp-3">{teaser}</p>
          <div className="flex flex-wrap gap-1.5 mt-2 font-mono text-[10px]">
            <span className="rounded-sm border border-border bg-surface-2 px-2 py-0.5">energy: {breed.activity}</span>
            <span className="rounded-sm border border-border bg-surface-2 px-2 py-0.5">affection: {breed.affection}</span>
            <span className="rounded-sm border border-border bg-surface-2 px-2 py-0.5">grooming: {breed.grooming}</span>
          </div>
          {breed.imageCredit && breed.imageHref && (
            <span
              className="font-mono text-[10px] text-foreground/45 mt-1"
              onClick={(e) => e.preventDefault()}
            >
              📷{" "}
              <a
                href={breed.imageHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
                onClick={(e) => e.stopPropagation()}
              >
                {breed.imageCredit}
              </a>
            </span>
          )}
        </div>
      </article>
    </Link>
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
            <p className="font-display font-semibold text-base mb-2">{row.q}</p>
            <div className="flex flex-col gap-2">
              {row.options.map((o) => (
                <button
                  key={o.value}
                  onClick={() => setPrefs((p) => ({ ...p, [row.key]: o.value }))}
                  className={`rounded-md border-2 px-3 py-2 text-sm text-left transition ${
                    prefs[row.key] === o.value
                      ? "border-border bg-primary/15"
                      : "border-border bg-surface hover:bg-primary/5"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h2 className="font-display text-2xl font-semibold mt-10 mb-1">
        {complete ? "Your matches, best first" : "All cat breeds"}
      </h2>
      <p className="text-foreground/70 mb-4 text-sm">
        {complete
          ? "Ranked to your answers — but every breed is here to browse. Click any card for the full profile."
          : "Browse the full line-up, or answer above to rank them to your lifestyle. Click any card for the full profile."}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 neko-fade-in">
        {ranked.map((b) => (
          <BreedCard key={b.slug} breed={b} match={topMatches.has(b.name)} />
        ))}
      </div>

      <h2 className="font-display text-2xl font-semibold mt-10 mb-1">Recommended gear</h2>
      <p className="text-foreground/70 mb-4 text-sm">
        Real, well-reviewed cat gear. Affiliate links — we may earn a commission (disclosure).
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        {GEAR.map((g) => (
          <AffiliateCard key={g.title} product={g} />
        ))}
      </div>
    </div>
  );
}
