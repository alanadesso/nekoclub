"use client";

import { useEffect, useRef, useState } from "react";
import { fx } from "@/lib/fx";
import { sfx } from "@/lib/sfx";
import { markFound } from "@/lib/eggs";
import { getGlobalCount, queueBoop } from "@/lib/boops";

/**
 * Round snoot-boop sticker in the corner of feed media. Click/tap → hearts
 * burst + soft "boop" + a per-item counter in localStorage ("neko-boops").
 * SSR renders the neutral state (no count); the count appears after mount —
 * no hydration mismatch. The very first boop ever unlocks the egg.
 *
 * Env-gated global counts: once the button scrolls into view (an
 * IntersectionObserver — off-screen cards spend no quota) it asks the
 * boops batcher for the site-wide count. If a number arrives the counter
 * shows global + this session's boops and each boop is also queued to the
 * server; if null (Upstash unset, offline, …) the button behaves exactly
 * as before — counts stay browser-local.
 */

const KEY = "neko-boops";

function readBoops(): Record<string, number> {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (parsed && typeof parsed === "object") return parsed as Record<string, number>;
    }
  } catch {
    /* fall through */
  }
  return {};
}

function writeBoops(map: Record<string, number>): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(map));
  } catch {
    /* private browsing */
  }
}

export default function BoopButton({ boopKey }: { boopKey: string }) {
  const [count, setCount] = useState(0);
  const [globalCount, setGlobalCount] = useState<number | null>(null);
  const [pop, setPop] = useState(false);
  const popTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  // Boops clicked this session before the global count arrived — folded in so
  // the visible number never goes backwards when the fetch resolves.
  const sessionBoops = useRef(0);

  useEffect(() => {
    setCount(readBoops()[boopKey] ?? 0);
    return () => {
      if (popTimer.current) clearTimeout(popTimer.current);
    };
  }, [boopKey]);

  // Fetch the global count only once the button is actually on screen.
  useEffect(() => {
    const el = btnRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    let cancelled = false;
    let io: IntersectionObserver | null = null;
    try {
      io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          io?.disconnect();
          getGlobalCount(boopKey).then((n) => {
            if (cancelled || n === null) return; // null → stay browser-local
            setGlobalCount(n + sessionBoops.current);
          });
        },
        { rootMargin: "64px" },
      );
      io.observe(el);
    } catch {
      /* fail soft — local counts still work */
    }
    return () => {
      cancelled = true;
      io?.disconnect();
    };
  }, [boopKey]);

  const boop = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    fx.burst({ x: r.left + r.width / 2, y: r.top + r.height / 2, kind: "hearts", count: 10 });
    sfx.play("boop");
    const map = readBoops();
    map[boopKey] = (map[boopKey] ?? 0) + 1;
    writeBoops(map);
    setCount(map[boopKey]);
    sessionBoops.current += 1;
    setGlobalCount((g) => (g === null ? g : g + 1));
    queueBoop(boopKey);
    markFound("first-boop");
    setPop(true);
    if (popTimer.current) clearTimeout(popTimer.current);
    popTimer.current = setTimeout(() => setPop(false), 320);
  };

  const shown = globalCount ?? count;

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={boop}
      aria-label="boop the cat"
      title="boop!"
      className={`absolute bottom-2 right-2 z-[5] sticker-chip bg-surface text-foreground h-8 px-2 normal-case tracking-normal ${
        pop ? "boop-pop" : ""
      }`}
    >
      <span aria-hidden>🐽</span>
      {shown > 0 && <span className="text-[10px] font-bold tabular-nums">{shown}</span>}
    </button>
  );
}
