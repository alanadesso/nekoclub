"use client";

import { useMemo, useState } from "react";
import {
  GROWTH_TABLE,
  dailyKcalForKittenG,
  expectedWeightG,
  isWeightHealthy,
} from "@/lib/kittenGrowth";

const STATUS_META = {
  low: { label: "Underweight", className: "bg-amber-500/15 text-amber-700 dark:text-amber-300" },
  healthy: { label: "Healthy range", className: "bg-green-500/15 text-green-700 dark:text-green-300" },
  high: { label: "Over the band", className: "bg-amber-500/15 text-amber-700 dark:text-amber-300" },
  unknown: { label: "—", className: "bg-zinc-500/15 text-zinc-700 dark:text-zinc-300" },
} as const;

export default function KittenGrowthCalculator() {
  const [weeks, setWeeks] = useState(8);
  const [weightG, setWeightG] = useState(1000);

  const status = useMemo(() => isWeightHealthy(weeks, weightG), [weeks, weightG]);
  const expected = useMemo(() => expectedWeightG(weeks), [weeks]);
  const kcal = useMemo(() => dailyKcalForKittenG(weightG, weeks), [weightG, weeks]);
  const meta = STATUS_META[status];

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl border border-border bg-surface p-5 grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Kitten age (weeks)
          <input
            type="number"
            min={1}
            max={104}
            step={1}
            value={weeks}
            onChange={(e) => setWeeks(Math.max(1, Math.min(104, Number(e.target.value) || 0)))}
            className="rounded-lg border border-border bg-background px-3 py-2 text-base"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium">
          Current weight (grams)
          <input
            type="number"
            min={50}
            max={8000}
            step={10}
            value={weightG}
            onChange={(e) => setWeightG(Math.max(50, Math.min(8000, Number(e.target.value) || 0)))}
            className="rounded-lg border border-border bg-background px-3 py-2 text-base"
          />
        </label>
      </div>

      <div className="rounded-2xl border-2 border-accent bg-accent/5 p-6 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs uppercase tracking-wide font-semibold opacity-60">
            Expected weight at {weeks} weeks
          </p>
          <span
            className={`text-[11px] font-semibold uppercase tracking-wide rounded-full px-2 py-0.5 ${meta.className}`}
          >
            {meta.label}
          </span>
        </div>
        <p className="text-3xl font-extrabold text-accent">{Math.round(expected)} g</p>
        <p className="text-sm opacity-75">
          Daily feeding guideline: <strong>{kcal} kcal/day</strong> at {weightG} g.
        </p>
      </div>

      <details className="rounded-xl border border-border bg-surface p-4">
        <summary className="cursor-pointer text-sm font-semibold">
          Full growth table
        </summary>
        <table className="w-full text-sm mt-3">
          <thead className="text-left opacity-60">
            <tr>
              <th className="py-1">Week</th>
              <th className="py-1">Expected</th>
              <th className="py-1">Healthy range</th>
              <th className="py-1">Feeding</th>
            </tr>
          </thead>
          <tbody>
            {GROWTH_TABLE.map((row) => (
              <tr key={row.weeks} className="border-t border-border">
                <td className="py-1.5 font-mono">{row.weeks}</td>
                <td className="py-1.5">{row.expectedWeightG} g</td>
                <td className="py-1.5">
                  {row.rangeG[0]}-{row.rangeG[1]} g
                </td>
                <td className="py-1.5 opacity-80">{row.feeding}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>

      <p className="text-xs opacity-50">
        Numbers are average guidelines — every kitten is different. Two
        consecutive flat-weight days, or any weight loss, warrants a vet call.
      </p>
    </div>
  );
}
