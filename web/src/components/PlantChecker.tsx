"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { PLANTS, PLANT_SAFETY_META, type Plant } from "@/lib/plants";

const CATEGORIES: { key: Plant["category"] | "any"; label: string }[] = [
  { key: "any", label: "All" },
  { key: "houseplant", label: "Houseplants" },
  { key: "flower", label: "Flowers" },
  { key: "herb", label: "Herbs" },
  { key: "tree", label: "Trees" },
  { key: "household", label: "Household" },
  { key: "holiday", label: "Holiday" },
  { key: "essential-oil", label: "Essential oils" },
];

function sortPlants(a: Plant, b: Plant): number {
  const r = PLANT_SAFETY_META[a.safety].rank - PLANT_SAFETY_META[b.safety].rank;
  return r !== 0 ? r : a.name.localeCompare(b.name);
}

function PlantImage({ plant }: { plant: Plant }) {
  if (!plant.image) {
    return (
      <div className="text-2xl shrink-0" aria-hidden>
        {plant.emoji}
      </div>
    );
  }
  return (
    <div className="relative w-16 h-16 rounded-sm border-2 border-border overflow-hidden shrink-0 bg-surface-2">
      <Image
        src={plant.image}
        alt={plant.name}
        fill
        sizes="64px"
        className="object-cover"
      />
    </div>
  );
}

export default function PlantChecker() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Plant["category"] | "any">("any");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = PLANTS.filter((p) =>
      category === "any" ? true : p.category === category,
    ).filter((p) =>
      q
        ? p.name.toLowerCase().includes(q) || p.note.toLowerCase().includes(q)
        : true,
    );
    return [...filtered].sort(sortPlants);
  }, [query, category]);

  return (
    <div className="flex flex-col gap-5">
      <p className="hatch rounded-sm border-2 border-warning bg-warning/10 px-4 py-2 text-sm">
        ⚠️ General information — when in doubt or your cat has eaten something
        suspicious, call your vet or a poison hotline immediately.
      </p>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a plant or household item (e.g. lily, pothos, tea-tree)…"
          className="rounded-sm border-2 border-border bg-background px-4 py-2.5 text-base flex-1 focus:outline-none focus:border-primary"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as Plant["category"] | "any")}
          className="rounded-sm border-2 border-border bg-background px-3 py-2 text-sm focus:outline-none focus:border-primary"
        >
          {CATEGORIES.map((c) => (
            <option key={c.key} value={c.key}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      {results.length === 0 ? (
        <p className="text-foreground/65 text-sm">
          No match for &ldquo;{query}&rdquo;. When unsure, treat it as suspicious
          and call your vet.
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {results.map((p) => (
            <li
              key={p.slug}
              className="sticker-card rounded-md bg-surface p-4 flex gap-3"
            >
              <PlantImage plant={p} />
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-semibold">
                    {!p.image && <span aria-hidden className="mr-1.5">{p.emoji}</span>}
                    {p.name}
                  </span>
                  <span
                    className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] rounded-sm border border-border px-2 py-0.5 shrink-0 ${PLANT_SAFETY_META[p.safety].badge}`}
                  >
                    {PLANT_SAFETY_META[p.safety].label}
                  </span>
                </div>
                <p className="text-sm text-foreground/75">{p.note}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/55">
                    #{p.category}
                  </span>
                  {p.imageCredit && (
                    <a
                      href={p.imageHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[10px] text-foreground/45 hover:underline"
                    >
                      Photo: {p.imageCredit} · Wikimedia Commons
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
