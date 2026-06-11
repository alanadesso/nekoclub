"use client";

import { useMemo, useState } from "react";
import {
  WESTERN_ZODIAC,
  JAPANESE_ZODIAC,
  signForDate,
  type Sign,
} from "@/lib/zodiac";
import ShareButton from "@/components/ShareButton";

function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function SignCard({ sign, highlight }: { sign: Sign; highlight?: boolean }) {
  return (
    <article
      className={`sticker-card rounded-md p-4 flex flex-col gap-2 ${
        highlight ? "bg-primary/10" : "bg-surface"
      }`}
    >
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden>
            {sign.emoji}
          </span>
          <span className="font-display text-lg font-semibold">{sign.name}</span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/65">{sign.dates}</span>
      </header>
      <p className="text-sm font-semibold text-primary">{sign.catName}</p>
      <p className="text-sm text-foreground/80">{sign.blurb}</p>
      <p className="font-mono text-xs text-foreground/65 italic">Ideal treat: {sign.treat}</p>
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
            className="rounded-sm border-2 border-border bg-background px-3 py-2 font-mono text-base focus:outline-none focus:border-primary"
          />
        </label>
      </div>

      {todaySign && (
        <div>
          <h2 className="font-display text-xl font-semibold mb-2">Today says…</h2>
          <SignCard sign={todaySign} highlight />
          <div className="mt-3">
            <ShareButton
              menu
              title="Cat Zodiac"
              text={`My cat is ${todaySign.catName} ${todaySign.emoji} — find your cat's sign!`}
              url="/zodiac"
              label="share my sign ↗"
            />
          </div>
        </div>
      )}

      <div>
        <h2 className="font-display text-2xl font-semibold mb-3">Western zodiac — cat edition</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {WESTERN_ZODIAC.map((s) => (
            <SignCard key={s.key} sign={s} highlight={s.key === todaySign?.key} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-display text-2xl font-semibold mb-3">Japanese zodiac — cat archetypes</h2>
        <p className="text-sm text-foreground/65 mb-3">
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
