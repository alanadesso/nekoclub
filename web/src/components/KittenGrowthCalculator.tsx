"use client";

import { useMemo, useState } from "react";
import {
  GROWTH_TABLE,
  dailyKcalForKittenG,
  expectedWeightG,
  isWeightHealthy,
} from "@/lib/kittenGrowth";

const STATUS_META = {
  low: { label: "Underweight", className: "bg-warning/15 text-warning border border-warning" },
  healthy: { label: "Healthy range", className: "bg-success/15 text-success border border-success" },
  high: { label: "Over the band", className: "bg-warning/15 text-warning border border-warning" },
  unknown: { label: "—", className: "bg-surface-2 text-foreground/70 border border-border" },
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
      <div className="sticker-card rounded-md bg-surface p-5 grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Kitten age (weeks)
          <input
            type="number"
            min={1}
            max={104}
            step={1}
            value={weeks}
            onChange={(e) => setWeeks(Math.max(1, Math.min(104, Number(e.target.value) || 0)))}
            className="rounded-sm border-2 border-border bg-background px-3 py-2 font-mono text-base focus:outline-none focus:border-primary"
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
            className="rounded-sm border-2 border-border bg-background px-3 py-2 font-mono text-base focus:outline-none focus:border-primary"
          />
        </label>
      </div>

      <div className="sticker-panel sticker-card rounded-md p-6 flex flex-col gap-3" data-tone="magenta">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.18em] font-semibold opacity-80">
            Expected weight at {weeks} weeks
          </p>
          <span
            className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] rounded-sm px-2 py-0.5 ${meta.className}`}
          >
            {meta.label}
          </span>
        </div>
        <p className="font-display text-4xl font-bold">{Math.round(expected)} g</p>
        <p className="text-sm opacity-90">
          Daily feeding guideline: <strong>{kcal} kcal/day</strong> at {weightG} g.
        </p>
      </div>

      <details className="sticker-card rounded-md bg-surface p-4">
        <summary className="cursor-pointer text-sm font-semibold">
          Full growth table
        </summary>
        <div className="overflow-x-auto">
        <table className="w-full min-w-[26rem] text-sm mt-3">
          <thead className="font-mono text-left text-foreground/65 uppercase tracking-[0.14em] text-xs">
            <tr>
              <th className="py-1">Week</th>
              <th className="py-1">Expected</th>
              <th className="py-1">Healthy range</th>
              <th className="py-1">Feeding</th>
            </tr>
          </thead>
          <tbody>
            {GROWTH_TABLE.map((row) => (
              <tr key={row.weeks} className="border-t border-border-soft">
                <td className="py-1.5 font-mono">{row.weeks}</td>
                <td className="py-1.5">{row.expectedWeightG} g</td>
                <td className="py-1.5">
                  {row.rangeG[0]}-{row.rangeG[1]} g
                </td>
                <td className="py-1.5 text-foreground/80">{row.feeding}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </details>

      <p className="font-mono text-xs text-foreground/55">
        Numbers are average guidelines — every kitten is different. Two
        consecutive flat-weight days, or any weight loss, warrants a vet call.
      </p>
    </div>
  );
}
