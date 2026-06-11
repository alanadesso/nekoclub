"use client";

import { useMemo, useState } from "react";
import {
  DIETS,
  LITTERS,
  PRESETS,
  annualEstimateUsd,
  type DietType,
  type LitterType,
} from "@/lib/foodCost";

export default function FoodCostCalculator() {
  const [weightKg, setWeightKg] = useState(4);
  const [diet, setDiet] = useState<DietType>("dry");
  const [litter, setLitter] = useState<LitterType>("clumping");
  const [cats, setCats] = useState(1);

  const estimate = useMemo(
    () => annualEstimateUsd(weightKg, diet, litter, cats),
    [weightKg, diet, litter, cats],
  );

  const applyPreset = (p: (typeof PRESETS)[number]) => {
    setWeightKg(p.catWeightKg);
    setDiet(p.diet);
    setLitter(p.litter);
    setCats(p.numCats);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => applyPreset(p)}
            className="sticker-card rounded-sm bg-surface px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] hover:bg-primary/10 hover:text-primary transition"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="sticker-card rounded-md bg-surface p-5 flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm font-medium">
            Cat weight (kg)
            <input
              type="number"
              min={0.5}
              max={12}
              step={0.5}
              value={weightKg}
              onChange={(e) =>
                setWeightKg(Math.max(0.5, Math.min(12, Number(e.target.value) || 0)))
              }
              className="rounded-sm border-2 border-border bg-background px-3 py-2 font-mono text-base focus:outline-none focus:border-primary"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium">
            Number of cats
            <input
              type="number"
              min={1}
              max={10}
              step={1}
              value={cats}
              onChange={(e) =>
                setCats(Math.max(1, Math.min(10, Number(e.target.value) || 1)))
              }
              className="rounded-sm border-2 border-border bg-background px-3 py-2 font-mono text-base focus:outline-none focus:border-primary"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium">
            Diet
            <select
              value={diet}
              onChange={(e) => setDiet(e.target.value as DietType)}
              className="rounded-sm border-2 border-border bg-background px-3 py-2 text-base focus:outline-none focus:border-primary"
            >
              {DIETS.map((d) => (
                <option key={d.key} value={d.key}>
                  {d.label} (~${d.pricePerKgUsd}/kg)
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium">
            Litter
            <select
              value={litter}
              onChange={(e) => setLitter(e.target.value as LitterType)}
              className="rounded-sm border-2 border-border bg-background px-3 py-2 text-base focus:outline-none focus:border-primary"
            >
              {LITTERS.map((l) => (
                <option key={l.key} value={l.key}>
                  {l.label} (~${l.pricePerKgUsd}/kg)
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="sticker-panel sticker-card rounded-md p-6" data-tone="magenta">
        <p className="font-mono text-xs uppercase tracking-[0.18em] font-semibold opacity-80 mb-2">
          Annual estimate
        </p>
        <div className="font-display text-5xl font-bold">
          ${Math.round(estimate.total).toLocaleString()}
        </div>
        <p className="text-sm opacity-90 mt-1">
          ${Math.round(estimate.total / 12).toLocaleString()} / month
        </p>
        <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
          <div>
            <p className="font-mono opacity-80 text-xs uppercase tracking-[0.14em] font-semibold">Food</p>
            <p className="font-display font-semibold text-lg">${Math.round(estimate.food).toLocaleString()}/yr</p>
          </div>
          <div>
            <p className="font-mono opacity-80 text-xs uppercase tracking-[0.14em] font-semibold">Litter</p>
            <p className="font-display font-semibold text-lg">${Math.round(estimate.litter).toLocaleString()}/yr</p>
          </div>
        </div>
      </div>

      <p className="font-mono text-xs text-foreground/55">
        Rough US-retail estimate based on typical price points. Premium brands,
        prescription diets and country-specific markups will move these numbers
        a lot.
      </p>
    </div>
  );
}
