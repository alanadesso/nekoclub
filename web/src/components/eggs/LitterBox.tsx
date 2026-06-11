"use client";

import { useEffect, useState } from "react";
import { EGGS, getFound, markFound, subscribe, type EggId } from "@/lib/eggs";
import { getMode, setMode, subscribeMode, type NekoMode } from "@/lib/mode";
import ShareButton from "@/components/ShareButton";

/**
 * The egg tracker. SSR renders the neutral "nothing found" state; the effect
 * syncs to localStorage after mount (no hydration mismatch — dates are
 * formatted in the effect, never in render). Visiting marks the "litterbox"
 * egg itself. Once anything is found, a "modes" sticker row exposes Cat Mode
 * and Sleepy Mode as plain toggles — the touch path for the typed eggs.
 */
export default function LitterBox() {
  const [found, setFound] = useState<Partial<Record<EggId, string>>>({});
  const [dates, setDates] = useState<Partial<Record<EggId, string>>>({});
  const [mode, setModeState] = useState<NekoMode>("");

  useEffect(() => {
    markFound("litterbox");
    const sync = () => {
      const f = getFound();
      setFound(f);
      const d: Partial<Record<EggId, string>> = {};
      for (const [k, v] of Object.entries(f)) {
        try {
          d[k as EggId] = new Date(v as string).toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
          });
        } catch {
          /* leave undated */
        }
      }
      setDates(d);
    };
    sync();
    const unEggs = subscribe(sync);
    setModeState(getMode());
    const unMode = subscribeMode(setModeState);
    return () => {
      unEggs();
      unMode();
    };
  }, []);

  const n = Object.keys(found).length;

  return (
    <div className="flex flex-col gap-10">
      <div>
        <div
          className="kinetic-display kinetic-display--duo"
          style={{ "--kinetic-size": "clamp(2.2rem, 7vw, 4.5rem)" } as React.CSSProperties}
          aria-label={`${n} of ${EGGS.length} cats found`}
        >
          🐾 {n} of {EGGS.length} cats found
        </div>
        <div className="mt-3">
          <ShareButton
            title="NekoClub hidden cats"
            text={`I found ${n} of ${EGGS.length} hidden cats on NekoClub 🐾 — can you find them all?`}
            url="/"
            label="Brag about it ↗"
          />
        </div>
      </div>

      {n >= 1 && (
        <div className="sticker-panel px-5 py-4" data-tone="lime">
          <p className="font-mono text-xs uppercase tracking-[0.18em] mb-2">Modes</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={mode === "cat"}
              onClick={() => setMode(mode === "cat" ? "" : "cat")}
              className={`sticker-chip sticker-chip--int border-[#14215A] ${
                mode === "cat" ? "bg-primary-pop text-white" : "bg-surface text-foreground"
              }`}
            >
              🐱 Cat Mode {mode === "cat" ? "on" : "off"}
            </button>
            <button
              type="button"
              aria-pressed={mode === "sleepy"}
              onClick={() => setMode(mode === "sleepy" ? "" : "sleepy")}
              className={`sticker-chip sticker-chip--int border-[#14215A] ${
                mode === "sleepy" ? "bg-primary-pop text-white" : "bg-surface text-foreground"
              }`}
            >
              🌙 Sleepy Mode {mode === "sleepy" ? "on" : "off"}
            </button>
          </div>
          <p className="text-xs mt-2 text-[#14215A]/80">
            (Cat Mode also answers to the magic word. Sleepy Mode visits on its own, late at night.)
          </p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {EGGS.map((egg) => {
          const when = dates[egg.id];
          const isFound = Boolean(found[egg.id]);
          return isFound ? (
            <div
              key={egg.id}
              className="sticker-card bg-secondary/25 px-4 py-4 flex flex-col gap-1"
            >
              <div className="flex items-center gap-2">
                <span aria-hidden className="text-2xl">
                  {egg.emoji}
                </span>
                <span className="font-display font-bold text-foreground">{egg.name}</span>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                found{when ? ` · ${when}` : ""}
              </p>
            </div>
          ) : (
            <div
              key={egg.id}
              className="sticker-panel px-4 py-4 flex flex-col gap-1"
              data-tone="navy"
            >
              <div className="flex items-center gap-2">
                <span aria-hidden className="text-2xl opacity-60">
                  🐈‍⬛
                </span>
                <span className="font-display font-bold opacity-70">???</span>
              </div>
              <p className="text-xs italic opacity-80">{egg.hint}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
