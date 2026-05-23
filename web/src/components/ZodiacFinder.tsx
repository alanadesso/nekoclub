"use client";

import { useMemo, useState } from "react";
import {
  WESTERN_ZODIAC,
  JAPANESE_ZODIAC,
  signForDate,
  type Sign,
} from "@/lib/zodiac";

function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function SignCard({ sign, highlight }: { sign: Sign; highlight?: boolean }) {
  return (
    <article
      className={`rounded-xl border bg-surface p-4 flex flex-col gap-2 ${
        highlight ? "border-accent ring-2 ring-accent/40" : "border-border"
      }`}
    >
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden>
            {sign.emoji}
          </span>
          <span className="font-semibold">{sign.name}</span>
        </div>
        <span className="text-[11px] opacity-60">{sign.dates}</span>
      </header>
      <p className="text-sm font-semibold text-accent">{sign.catName}</p>
      <p className="text-sm opacity-80">{sign.blurb}</p>
      <p className="text-xs opacity-65 italic">Ideal treat: {sign.treat}</p>
    </article>
  );
}

export default function ZodiacFinder() {
  const [date, setDate] = useState<string>(todayISO());

  const todaySign = useMemo(() => {
    const [y, m, d] = date.split("-").map(Number);
    if (!y || !m || !d) return null;
    return signForDate(m, d);
  }, [date]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row gap-3 items-start">
        <label className="flex flex-col gap-2 text-sm font-medium flex-1">
          Your cat&rsquo;s birthday (or your own)
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg border border-border bg-background px-3 py-2 text-base"
          />
        </label>
      </div>

      {todaySign && (
        <div>
          <h2 className="text-lg font-semibold mb-2">Today says…</h2>
          <SignCard sign={todaySign} highlight />
        </div>
      )}

      <div>
        <h2 className="text-xl font-bold mb-3">Western zodiac — cat edition</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {WESTERN_ZODIAC.map((s) => (
            <SignCard key={s.key} sign={s} highlight={s.key === todaySign?.key} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-3">Japanese zodiac — cat archetypes</h2>
        <p className="text-sm opacity-60 mb-3">
          (Twelve-animal cycle, reinterpreted as cat personalities.)
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {JAPANESE_ZODIAC.map((s) => (
            <SignCard key={s.key} sign={s} />
          ))}
        </div>
      </div>
    </div>
  );
}
