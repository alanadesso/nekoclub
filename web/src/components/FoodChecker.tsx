"use client";

import { useMemo, useState } from "react";
import { FOODS, SAFETY_META, type Food } from "@/lib/foods";

function sortFoods(a: Food, b: Food): number {
  const r = SAFETY_META[a.safety].rank - SAFETY_META[b.safety].rank;
  return r !== 0 ? r : a.name.localeCompare(b.name);
}

export default function FoodChecker() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = q ? FOODS.filter((f) => f.name.toLowerCase().includes(q)) : FOODS;
    return [...matched].sort(sortFoods);
  }, [query]);

  return (
    <div className="flex flex-col gap-5">
      <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm">
        ⚠️ General information, not veterinary advice — when in doubt, call your vet.
      </p>

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search a food (e.g. chocolate, tuna, milk)…"
        className="rounded-lg border border-border bg-background px-4 py-2.5 text-base"
      />

      {results.length === 0 ? (
        <p className="opacity-60 text-sm">
          No match for &ldquo;{query}&rdquo;. Try a simpler word, or ask your vet about anything not listed.
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {results.map((f) => (
            <li key={f.slug} className="rounded-xl border border-border bg-surface p-4 flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold">
                  <span aria-hidden className="mr-1.5">{f.emoji}</span>
                  {f.name}
                </span>
                <span className={`text-[11px] font-semibold uppercase tracking-wide rounded-full px-2 py-0.5 ${SAFETY_META[f.safety].badge}`}>
                  {SAFETY_META[f.safety].label}
                </span>
              </div>
              <p className="text-sm opacity-75">{f.note}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
