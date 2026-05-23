"use client";

import { useMemo, useState } from "react";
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
      <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm">
        ⚠️ General information — when in doubt or your cat has eaten something
        suspicious, call your vet or a poison hotline immediately.
      </p>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a plant or household item (e.g. lily, pothos, tea-tree)…"
          className="rounded-lg border border-border bg-background px-4 py-2.5 text-base flex-1"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as Plant["category"] | "any")}
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
        >
          {CATEGORIES.map((c) => (
            <option key={c.key} value={c.key}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      {results.length === 0 ? (
        <p className="opacity-60 text-sm">
          No match for &ldquo;{query}&rdquo;. When unsure, treat it as suspicious
          and call your vet.
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {results.map((p) => (
            <li
              key={p.slug}
              className="rounded-xl border border-border bg-surface p-4 flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold">
                  <span aria-hidden className="mr-1.5">{p.emoji}</span>
                  {p.name}
                </span>
                <span
                  className={`text-[11px] font-semibold uppercase tracking-wide rounded-full px-2 py-0.5 ${PLANT_SAFETY_META[p.safety].badge}`}
                >
                  {PLANT_SAFETY_META[p.safety].label}
                </span>
              </div>
              <p className="text-sm opacity-75">{p.note}</p>
              <span className="text-[10px] uppercase tracking-wide opacity-50 mt-1">
                #{p.category}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
