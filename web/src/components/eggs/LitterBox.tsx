"use client";

import { useEffect, useState } from "react";
import {
  EGGS,
  getFound,
  getTimeline,
  getEggStats,
  markFound,
  subscribe,
  type EggId,
} from "@/lib/eggs";
import { getMode, setMode, subscribeMode, type NekoMode } from "@/lib/mode";
import { fx } from "@/lib/fx";
import ShareButton from "@/components/ShareButton";

const CELEBRATE_KEY = "neko-eggs-celebrated-v1";

function hasCelebrated(): boolean {
  try { return sessionStorage.getItem(CELEBRATE_KEY) === "1"; } catch { return false; }
}
function markCelebrated(): void {
  try { sessionStorage.setItem(CELEBRATE_KEY, "1"); } catch {}
}

function fmtDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

/**
 * The egg tracker. SSR renders neutral "nothing found" state; everything that
 * reads localStorage runs in effects (no hydration mismatch).
 *
 * Features (June 2026):
 * - Stats strip: count / first-find / latest-find / days collecting
 * - Discovery timeline (oldest → newest)
 * - 13/13 completion celebration (confetti burst, session-rate-limited;
 *   prefers-reduced-motion → static badge instead)
 * - ShareButton with progress text
 * - Modes panel (Cat / Sleepy toggles, shown after first egg)
 * - Grid of found + unfound egg cards
 */
export default function LitterBox() {
  const [found, setFound] = useState<Partial<Record<EggId, string>>>({});
  const [dates, setDates] = useState<Partial<Record<EggId, string>>>({});
  const [timeline, setTimeline] = useState<ReturnType<typeof getTimeline>>([]);
  const [stats, setStats] = useState<ReturnType<typeof getEggStats>>({
    count: 0,
    total: EGGS.length,
    firstIso: null,
    latestIso: null,
    daysCollecting: null,
  });
  const [mode, setModeState] = useState<NekoMode>("");
  const [celebrationFired, setCelebrationFired] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    markFound("litterbox");

    // Check reduced-motion preference once on mount.
    setReducedMotion(matchMedia("(prefers-reduced-motion: reduce)").matches);

    const sync = () => {
      const f = getFound();
      setFound(f);
      const d: Partial<Record<EggId, string>> = {};
      for (const [k, v] of Object.entries(f)) {
        const formatted = fmtDate(v as string);
        if (formatted) d[k as EggId] = formatted;
      }
      setDates(d);
      setTimeline(getTimeline());
      setStats(getEggStats());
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

  // 13/13 completion celebration — fires at most once per session.
  useEffect(() => {
    const n = Object.keys(found).length;
    if (n < EGGS.length || celebrationFired || hasCelebrated()) return;
    markCelebrated();
    setCelebrationFired(true);
    if (!reducedMotion) {
      try {
        fx.burst({ x: window.innerWidth / 2, y: window.innerHeight * 0.25, kind: "confetti", count: 40 });
        setTimeout(() => {
          fx.burst({ x: window.innerWidth * 0.2, y: window.innerHeight * 0.4, kind: "confetti", count: 20 });
          fx.burst({ x: window.innerWidth * 0.8, y: window.innerHeight * 0.4, kind: "confetti", count: 20 });
        }, 400);
      } catch {
        /* no-op */
      }
    }
  }, [found, celebrationFired, reducedMotion]);

  const n = Object.keys(found).length;
  const isComplete = n === EGGS.length;

  return (
    <div className="flex flex-col gap-10">
      {/* ── Kinetic counter + share ── */}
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
            text={`I found ${n} of ${EGGS.length} secrets on NekoClub 🐾 — can you find them all?`}
            url="/"
            label="Brag about it ↗"
          />
        </div>
      </div>

      {/* ── 13/13 celebration badge (static, shown under reduced-motion OR after burst) ── */}
      {isComplete && (reducedMotion || celebrationFired) && (
        <div
          className="sticker-panel px-5 py-4 text-center"
          data-tone="magenta"
          role="status"
          aria-label="All eggs found — congratulations!"
        >
          <p className="font-display font-extrabold text-2xl">🎉 All 13 found!</p>
          <p className="font-mono text-xs mt-1 opacity-80">You&apos;ve uncovered every secret on NekoClub.</p>
        </div>
      )}

      {/* ── Stats strip ── */}
      {n >= 1 && (
        <div className="sticker-panel px-5 py-4" data-tone="lime">
          <p className="font-mono text-xs uppercase tracking-[0.18em] mb-3">Stats</p>
          <div className="flex flex-wrap gap-3" role="list">
            <div className="sticker-chip text-[#14215A] border-[#14215A]" role="listitem">
              {n}/{EGGS.length} found
            </div>
            {stats.firstIso && (
              <div className="sticker-chip text-[#14215A] border-[#14215A]" role="listitem">
                First: {fmtDate(stats.firstIso)}
              </div>
            )}
            {stats.latestIso && stats.latestIso !== stats.firstIso && (
              <div className="sticker-chip text-[#14215A] border-[#14215A]" role="listitem">
                Latest: {fmtDate(stats.latestIso)}
              </div>
            )}
            {stats.daysCollecting !== null && (
              <div className="sticker-chip text-[#14215A] border-[#14215A]" role="listitem">
                {stats.daysCollecting} day{stats.daysCollecting !== 1 ? "s" : ""} collecting
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Modes panel ── */}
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

      {/* ── Discovery timeline ── */}
      {timeline.length >= 2 && (
        <section aria-label="Discovery timeline">
          <h2 className="font-display font-bold text-lg mb-3 text-foreground">Timeline</h2>
          <ol className="flex flex-col gap-2" data-testid="egg-timeline">
            {timeline.map(({ egg, isoDate }) => (
              <li
                key={egg.id}
                className="sticker-card bg-surface px-4 py-3 flex items-center gap-3"
              >
                <span aria-hidden className="text-xl">{egg.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-bold text-sm text-foreground">{egg.name}</p>
                </div>
                <time
                  dateTime={isoDate}
                  className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted shrink-0"
                >
                  {fmtDate(isoDate)}
                </time>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* ── Egg grid (found + unfound) ── */}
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
