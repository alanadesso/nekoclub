"use client";

import { useMemo, useState } from "react";
import { dueDateFromConception, stageFor, GESTATION } from "@/lib/pregnancy";

function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function diffDays(fromISO: string, toISO: string): number {
  const a = new Date(fromISO).getTime();
  const b = new Date(toISO).getTime();
  return Math.round((b - a) / 86_400_000);
}

export default function PregnancyCalculator() {
  const [conception, setConception] = useState<string>(todayISO());
  const dueDate = useMemo(() => dueDateFromConception(conception), [conception]);
  const day = useMemo(() => diffDays(conception, todayISO()), [conception]);
  const stage = useMemo(() => (day >= 0 && day <= 67 ? stageFor(day) : null), [day]);

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl border border-border bg-surface p-5 flex flex-col gap-4 max-w-md">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Approximate conception date
          <input
            type="date"
            value={conception}
            onChange={(e) => setConception(e.target.value)}
            className="rounded-lg border border-border bg-background px-3 py-2 text-base"
          />
        </label>
        <div className="text-sm">
          <p>
            Expected due date:{" "}
            <strong className="text-accent">
              {new Date(dueDate).toLocaleDateString(undefined, {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </strong>
          </p>
          {day >= 0 && day <= 67 && (
            <p className="opacity-70 mt-1">
              Today is day <strong>{day}</strong> of pregnancy.
              {stage ? ` Stage: ${stage.title}.` : ""}
            </p>
          )}
          {day < 0 && (
            <p className="opacity-70 mt-1">
              That conception date is in the future — preparing early!
            </p>
          )}
          {day > 67 && (
            <p className="opacity-70 mt-1">
              That date is more than 67 days ago — the kittens should already
              have arrived. 🐾
            </p>
          )}
        </div>
      </div>

      <ol className="flex flex-col gap-3">
        {GESTATION.map((s, i) => {
          const isCurrent = stage?.title === s.title;
          return (
            <li
              key={`${s.title}-${i}`}
              className={`rounded-xl border bg-surface p-4 flex flex-col gap-2 ${
                isCurrent ? "border-accent ring-2 ring-accent/40" : "border-border"
              }`}
            >
              <header className="flex items-center justify-between gap-2">
                <span className="font-semibold">{s.title}</span>
                <span className="text-[11px] opacity-60">{s.weekRange}</span>
              </header>
              <p className="text-sm opacity-80">{s.what}</p>
              <div>
                <p className="text-xs uppercase tracking-wide opacity-50 font-semibold mb-1">
                  Signs
                </p>
                <ul className="text-sm opacity-80 list-disc pl-5">
                  {s.signs.map((sig, j) => (
                    <li key={j}>{sig}</li>
                  ))}
                </ul>
              </div>
              <p className="text-xs italic opacity-70">Care: {s.care}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
