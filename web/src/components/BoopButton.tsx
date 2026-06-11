"use client";

import { useEffect, useRef, useState } from "react";
import { fx } from "@/lib/fx";
import { sfx } from "@/lib/sfx";
import { markFound } from "@/lib/eggs";

/**
 * Round snoot-boop sticker in the corner of feed media. Click/tap → hearts
 * burst + soft "boop" + a per-item counter in localStorage ("neko-boops").
 * SSR renders the neutral state (no count); the count appears after mount —
 * no hydration mismatch. The very first boop ever unlocks the egg.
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
  const [pop, setPop] = useState(false);
  const popTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setCount(readBoops()[boopKey] ?? 0);
    return () => {
      if (popTimer.current) clearTimeout(popTimer.current);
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
    markFound("first-boop");
    setPop(true);
    if (popTimer.current) clearTimeout(popTimer.current);
    popTimer.current = setTimeout(() => setPop(false), 320);
  };

  return (
    <button
      type="button"
      onClick={boop}
      aria-label="boop the cat"
      title="boop!"
      className={`absolute bottom-2 right-2 z-[5] sticker-chip bg-surface text-foreground h-8 px-2 normal-case tracking-normal ${
        pop ? "boop-pop" : ""
      }`}
    >
      <span aria-hidden>🐽</span>
      {count > 0 && <span className="text-[10px] font-bold tabular-nums">{count}</span>}
    </button>
  );
}
