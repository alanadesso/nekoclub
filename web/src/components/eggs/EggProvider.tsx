"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { EGGS, getFound, markFound, type EggId } from "@/lib/eggs";
import { getMode, setMode } from "@/lib/mode";
import { fx } from "@/lib/fx";
import { sfx } from "@/lib/sfx";

/**
 * The one egg-engine client island, mounted once in layout.tsx. Renders only
 * a toast stack (bottom-left), the sleepy-mode prompt/banner, the nine-lives
 * counter chip, the edge-peek cat, and the idle 😴 — everything else is
 * listeners in effects. Hard rules honoured here:
 * - keyboard eggs never fire while typing (input/textarea/select/
 *   contenteditable/IME guard);
 * - interruptive eggs (fly-by, peek) are rate-limited via sessionStorage,
 *   dismissible, and never steal focus;
 * - the mascot is lazily imported after requestIdleCallback;
 * - no Math.random/Date in render paths — only inside effects and handlers.
 */

type ToastInput =
  | { kind: "egg"; name: string; emoji: string; count: number }
  | { kind: "deep" }
  | { kind: "flyby" };
type Toast = ToastInput & { key: number };

const KONAMI = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
];

function ssGet(k: string): string | null {
  try {
    return sessionStorage.getItem(k);
  } catch {
    return null;
  }
}
function ssSet(k: string, v: string): void {
  try {
    sessionStorage.setItem(k, v);
  } catch {
    /* private browsing */
  }
}
function ssDel(k: string): void {
  try {
    sessionStorage.removeItem(k);
  } catch {
    /* no-op */
  }
}

function isTyping(e: KeyboardEvent): boolean {
  if (e.isComposing) return true;
  const t = e.target as HTMLElement | null;
  if (!t || !t.tagName) return false;
  const tag = t.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || t.isContentEditable;
}

// One console greeting per page load is enough, even across remounts.
let consoleGreeted = false;

declare global {
  interface Window {
    meow?: () => string;
  }
}

export default function EggProvider() {
  // ---- toast queue (one visible at a time, rest queued) -------------------
  const [toast, setToast] = useState<Toast | null>(null);
  const queueRef = useRef<Toast[]>([]);
  const keyRef = useRef(0);

  const pump = useCallback(() => {
    setToast((cur) => cur ?? queueRef.current.shift() ?? null);
  }, []);

  const enqueue = useCallback(
    (t: ToastInput) => {
      queueRef.current.push({ ...t, key: ++keyRef.current });
      pump();
    },
    [pump],
  );

  const dismiss = useCallback(() => {
    setToast(null);
    pump();
  }, [pump]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(dismiss, 6000);
    return () => clearTimeout(t);
  }, [toast, dismiss]);

  // ---- misc UI state -------------------------------------------------------
  const [lives, setLives] = useState(0); // nine-lives counter chip
  const [sleepyPrompt, setSleepyPrompt] = useState(false);
  const [sleepyBanner, setSleepyBanner] = useState(false);
  const [purring, setPurring] = useState(false);
  const [idleZzz, setIdleZzz] = useState(false);
  const [peek, setPeek] = useState<{ edge: "left" | "right"; top: number; shown: boolean } | null>(
    null,
  );
  const [Mascot, setMascot] = useState<ComponentType | null>(null);

  // ---- egg-found toasts ----------------------------------------------------
  useEffect(() => {
    const onFound = (e: Event) => {
      const id = (e as CustomEvent<{ id: EggId }>).detail?.id;
      const egg = EGGS.find((x) => x.id === id);
      if (!egg) return;
      enqueue({
        kind: "egg",
        name: egg.name,
        emoji: egg.emoji,
        count: Object.keys(getFound()).length,
      });
    };
    window.addEventListener("neko:egg-found", onFound);
    return () => window.removeEventListener("neko:egg-found", onFound);
  }, [enqueue]);

  // ---- console cat + window.meow() ----------------------------------------
  useEffect(() => {
    if (!consoleGreeted) {
      consoleGreeted = true;
      const art = String.raw`
 /\_/\    meow! you found the console.
( o.o )   try typing meow() right here —
 > ^ <    and /litterbox tracks every egg you find.
`;
      // eslint-disable-next-line no-console
      console.log(
        "%c" + art + '\n(psst: the magic word works on the page too — type "meow" there, not here 😉)',
        "color:#FF2E9B;font-family:monospace;font-weight:bold;",
      );
    }
    if (typeof window.meow !== "function") {
      window.meow = () => {
        const newly = markFound("console-cat");
        try {
          fx.burst({
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
            kind: "hearts",
            count: 14,
          });
        } catch {
          /* no-op */
        }
        return newly
          ? "🐾 mrrp! Console Cat unlocked — see /litterbox"
          : "🐾 mrrp! (you already found this one — /litterbox has the rest)";
      };
    }
  }, []);

  // ---- keyboard eggs: konami / "meow" / "zoomies" ---------------------------
  const triggerKonami = useCallback(() => {
    fx.burst({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      kind: "confetti",
      count: 70,
    });
    markFound("konami");
  }, []);

  const triggerZoomies = useCallback(() => {
    fx.zoomies();
    try {
      document.body.classList.add("zoomies-active");
      setTimeout(() => document.body.classList.remove("zoomies-active"), 1500);
    } catch {
      /* no-op */
    }
    markFound("zoomies");
  }, []);

  const toggleCatMode = useCallback(() => {
    const next = getMode() === "cat" ? "" : "cat";
    setMode(next);
    if (next === "cat") sfx.play("mrrp");
    markFound("meow-mode");
  }, []);

  useEffect(() => {
    let konamiAt = 0; // progress through the code
    let typed = ""; // rolling letter buffer
    const onKey = (e: KeyboardEvent) => {
      if (isTyping(e) || e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase();
      // konami progress
      konamiAt = key === KONAMI[konamiAt] ? konamiAt + 1 : key === KONAMI[0] ? 1 : 0;
      if (konamiAt === KONAMI.length) {
        konamiAt = 0;
        triggerKonami();
      }
      // typed words
      if (key.length === 1 && /[a-z]/.test(key)) {
        typed = (typed + key).slice(-12);
        if (typed.endsWith("meow")) {
          typed = "";
          toggleCatMode();
        } else if (typed.endsWith("zoomies")) {
          typed = "";
          triggerZoomies();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [triggerKonami, triggerZoomies, toggleCatMode]);

  // ---- click-delegated eggs: nine lives / hero taps / divider taps ----------
  useEffect(() => {
    let livesTimer: ReturnType<typeof setTimeout> | null = null;
    let heroTaps: number[] = [];
    let dividerTaps: number[] = [];

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Nine lives — sessionStorage backs the count so the logo's full-page
      // navigation can't wipe it; clicks 2..8 inside the window are captured.
      if (target.closest("#neko-logo")) {
        const now = Date.now();
        const raw = ssGet("neko-lives");
        let count = 0;
        let startedAt = now;
        if (raw) {
          const [c, ts] = raw.split(":");
          if (now - Number(ts) <= 10000) {
            count = Number(c) || 0;
            startedAt = Number(ts);
          }
        }
        count += 1;
        if (count >= 2 && count < 9) e.preventDefault();
        if (count >= 9) {
          e.preventDefault();
          ssDel("neko-lives");
          setLives(0);
          fx.burst({
            x: window.innerWidth / 2,
            y: window.innerHeight / 3,
            kind: "confetti",
            count: 80,
          });
          markFound("nine-lives");
        } else {
          ssSet("neko-lives", `${count}:${startedAt}`);
          setLives(count);
          if (livesTimer) clearTimeout(livesTimer);
          livesTimer = setTimeout(() => {
            setLives(0);
            ssDel("neko-lives");
          }, 10000 - (now - startedAt));
        }
        return;
      }

      // Konami touch path: 10 rapid taps on the hero cat.
      if (target.closest("#hero-cat")) {
        const now = performance.now();
        heroTaps = [...heroTaps.filter((t) => now - t < 4000), now];
        if (heroTaps.length >= 10) {
          heroTaps = [];
          triggerKonami();
        }
        return;
      }

      // Zoomies touch path: triple-tap a KineticDivider word.
      if (target.closest("[data-kinetic-divider]")) {
        const now = performance.now();
        dividerTaps = [...dividerTaps.filter((t) => now - t < 1200), now];
        if (dividerTaps.length >= 3) {
          dividerTaps = [];
          triggerZoomies();
        }
      }
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      if (livesTimer) clearTimeout(livesTimer);
    };
  }, [triggerKonami, triggerZoomies]);

  // ---- deep scroll ----------------------------------------------------------
  useEffect(() => {
    const sentinel = document.getElementById("bottom-sentinel");
    if (!sentinel || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (window.scrollY <= window.innerHeight) continue;
        if (ssGet("neko-deep")) continue;
        ssSet("neko-deep", "1");
        markFound("deep-scroll");
        enqueue({ kind: "deep" });
        io.disconnect();
      }
    });
    io.observe(sentinel);
    return () => io.disconnect();
  }, [enqueue]);

  // ---- sleepy mode prompt (22:00–06:00 local, once per session) -------------
  useEffect(() => {
    const h = new Date().getHours();
    const night = h >= 22 || h < 6;
    if (!night || getMode() === "sleepy" || ssGet("neko-sleepy-prompted")) return;
    ssSet("neko-sleepy-prompted", "1");
    setSleepyPrompt(true);
  }, []);

  const acceptSleepy = useCallback(() => {
    setSleepyPrompt(false);
    setMode("sleepy");
    markFound("sleepy");
    setSleepyBanner(true);
  }, []);

  const togglePurr = useCallback(() => {
    setPurring((p) => {
      sfx.play(p ? "purr-stop" : "purr-start");
      return !p;
    });
  }, []);

  const closeSleepyBanner = useCallback(() => {
    sfx.play("purr-stop");
    setPurring(false);
    setSleepyBanner(false);
  }, []);

  // ---- caturday --------------------------------------------------------------
  useEffect(() => {
    if (new Date().getDay() !== 6) return;
    document.documentElement.classList.add("caturday");
    markFound("caturday");
    return () => document.documentElement.classList.remove("caturday");
  }, []);

  // ---- idle cat (60s, once per session) --------------------------------------
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    let zzzTimer: ReturnType<typeof setTimeout> | null = null;
    const fire = () => {
      if (ssGet("neko-idle")) return;
      ssSet("neko-idle", "1");
      markFound("idle-cat");
      try {
        window.dispatchEvent(new Event("neko:idle")); // mascot curls up
      } catch {
        /* no-op */
      }
      if (document.documentElement.dataset.mascot !== "1") {
        setIdleZzz(true);
        zzzTimer = setTimeout(() => setIdleZzz(false), 5000);
      }
    };
    const reset = () => {
      if (timer) clearTimeout(timer);
      if (ssGet("neko-idle")) return;
      timer = setTimeout(fire, 60000);
    };
    reset();
    const opts = { passive: true } as const;
    window.addEventListener("pointermove", reset, opts);
    window.addEventListener("pointerdown", reset, opts);
    window.addEventListener("keydown", reset);
    window.addEventListener("scroll", reset, opts);
    return () => {
      if (timer) clearTimeout(timer);
      if (zzzTimer) clearTimeout(zzzTimer);
      window.removeEventListener("pointermove", reset);
      window.removeEventListener("pointerdown", reset);
      window.removeEventListener("keydown", reset);
      window.removeEventListener("scroll", reset);
    };
  }, []);

  // ---- rare fly-by (scroll-rolled, ≥30s between rolls, once per session) ------
  useEffect(() => {
    let lastRoll = 0;
    const onScroll = () => {
      if (ssGet("neko-flyby")) return;
      const now = performance.now();
      if (now - lastRoll < 30000) return;
      lastRoll = now;
      if (Math.random() >= 0.025) return;
      ssSet("neko-flyby", "1");
      fx.flyby();
      markFound("flyby");
      enqueue({ kind: "flyby" });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [enqueue]);

  // ---- edge peek (~90s cadence, low probability, once per session) ------------
  useEffect(() => {
    let inTimer: ReturnType<typeof setTimeout> | null = null;
    let outTimer: ReturnType<typeof setTimeout> | null = null;
    const interval = setInterval(() => {
      if (ssGet("neko-peek") || document.visibilityState !== "visible") return;
      if (Math.random() >= 0.3) return;
      ssSet("neko-peek", "1"); // shown counts — unclicked re-rolls next session
      const edge: "left" | "right" = Math.random() < 0.5 ? "left" : "right";
      const top = 25 + Math.random() * 50; // vh
      setPeek({ edge, top, shown: false });
      inTimer = setTimeout(() => setPeek((p) => (p ? { ...p, shown: true } : p)), 40);
      outTimer = setTimeout(() => setPeek(null), 2600);
    }, 90000);
    return () => {
      clearInterval(interval);
      if (inTimer) clearTimeout(inTimer);
      if (outTimer) clearTimeout(outTimer);
    };
  }, []);

  const catchPeek = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    fx.burst({ x: r.left + r.width / 2, y: r.top + r.height / 2, kind: "paws", count: 8 });
    sfx.play("boop");
    markFound("peek");
    setPeek(null);
  }, []);

  // ---- lazy mascot (desktop, motion allowed, after idle callback) -------------
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    const load = () => {
      void import("@/components/fx/Mascot").then((m) => {
        if (!cancelled) setMascot(() => m.default);
      });
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    let fallback: ReturnType<typeof setTimeout> | null = null;
    if (typeof w.requestIdleCallback === "function") w.requestIdleCallback(load);
    else fallback = setTimeout(load, 3000);
    return () => {
      cancelled = true;
      if (fallback) clearTimeout(fallback);
    };
  }, []);

  // ---- render: toasts, banners, chips, peek, mascot ----------------------------
  return (
    <>
      {/* toast stack */}
      <div
        aria-live="polite"
        className="fixed bottom-4 left-4 z-[70] flex flex-col gap-2 max-w-[20rem]"
      >
        {toast && (
          <div className="neko-toast sticker-card bg-surface px-4 py-3 text-sm text-foreground">
            {toast.kind === "egg" && (
              <p>
                🐾 Egg found: <strong>{toast.name}</strong>! <span aria-hidden>{toast.emoji}</span>{" "}
                <span className="font-mono text-xs text-muted">
                  ({toast.count}/{EGGS.length})
                </span>{" "}
                <a href="/litterbox" className="font-semibold text-primary hover:underline">
                  the litter box →
                </a>
              </p>
            )}
            {toast.kind === "deep" && (
              <div>
                <pre aria-hidden className="font-mono text-xs leading-tight mb-1">{`  zzZ
 /\\_/\\
( -.- )
 (   )~`}</pre>
                <p>you reached the very bottom. the cats are impressed.</p>
              </div>
            )}
            {toast.kind === "flyby" && (
              <p>
                🌈 a rare cat flew by! want the OG?{" "}
                <a
                  href="https://nyan.cat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary hover:underline"
                >
                  nyan.cat ↗
                </a>
              </p>
            )}
            <button
              type="button"
              onClick={dismiss}
              aria-label="Dismiss"
              className="absolute top-1.5 right-2 text-muted hover:text-foreground text-xs"
            >
              ✕
            </button>
          </div>
        )}

        {/* sleepy prompt — persists until answered, never auto-applies */}
        {sleepyPrompt && (
          <div className="neko-toast sticker-card bg-surface px-4 py-3 text-sm text-foreground">
            <p className="mb-2">the cats are sleepy… enter Sleepy Mode? 🌙</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={acceptSleepy}
                className="sticker-chip sticker-chip--int bg-secondary text-[#14215A] border-[#14215A]"
              >
                yes
              </button>
              <button
                type="button"
                onClick={() => setSleepyPrompt(false)}
                className="sticker-chip sticker-chip--int text-foreground"
              >
                not now
              </button>
            </div>
          </div>
        )}
      </div>

      {/* sleepy banner with the purr chip */}
      {sleepyBanner && (
        <div className="fixed bottom-4 right-4 z-[70] sticker-card bg-surface px-3 py-2 text-sm text-foreground flex items-center gap-2">
          <span aria-hidden>🌙</span>
          <span className="font-mono text-xs uppercase tracking-[0.12em]">sleepy mode</span>
          <button
            type="button"
            onClick={togglePurr}
            aria-pressed={purring}
            className={`sticker-chip sticker-chip--int ${
              purring ? "bg-secondary text-[#14215A] border-[#14215A]" : "text-foreground"
            }`}
          >
            {purring ? "⏹ purring" : "😻 purr"}
          </button>
          <button
            type="button"
            onClick={closeSleepyBanner}
            aria-label="Close sleepy banner"
            className="text-muted hover:text-foreground text-xs"
          >
            ✕
          </button>
        </div>
      )}

      {/* nine-lives counter chip near the logo */}
      {lives >= 3 && lives < 9 && (
        <div
          aria-live="polite"
          className="fixed top-[4.5rem] left-4 z-[70] sticker-chip bg-secondary text-[#14215A] border-[#14215A]"
        >
          {lives}/9 lives
        </div>
      )}

      {/* idle 😴 — only when the mascot isn't around to nap */}
      {idleZzz && (
        <div
          aria-hidden
          className="neko-idle-zzz fixed bottom-6 right-6 z-40 text-4xl pointer-events-none select-none"
        >
          😴
        </div>
      )}

      {/* edge peek — the peeking cat itself is clickable, nothing else */}
      {peek && (
        <button
          type="button"
          onClick={catchPeek}
          aria-label="A curious cat is peeking — boop it"
          className="neko-peek fixed z-40 p-0 bg-transparent border-0"
          style={{
            top: `${peek.top}vh`,
            ...(peek.edge === "left" ? { left: 0 } : { right: 0 }),
            transform: peek.shown
              ? "translateX(0)"
              : `translateX(${peek.edge === "left" ? "-110%" : "110%"})`,
          }}
        >
          <svg
            viewBox="0 0 32 32"
            width="44"
            height="44"
            aria-hidden
            style={{
              transform: `rotate(${peek.edge === "left" ? "90deg" : "-90deg"})`,
            }}
          >
            <path
              d="M8 14 L5 4 L13 11 Q16 9.5 19 11 L27 4 L24 14 Q26 22 16 27 Q6 22 8 14 Z"
              fill="#FF2E9B"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="12.5" cy="16" r="1.1" fill="#ffffff" />
            <circle cx="19.5" cy="16" r="1.1" fill="#ffffff" />
          </svg>
        </button>
      )}

      {Mascot && <Mascot />}
    </>
  );
}
