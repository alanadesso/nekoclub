"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor-chasing mini-cat (desktop only — EggProvider mounts this lazily,
 * after idle, when (pointer:fine) and motion is allowed). An original SVG —
 * the cat-cursor head mark plus a simple body — lerp-follows the pointer at
 * a lazy pace, sits when it catches up or the cursor rests ~5s, and curls up
 * with a zzz on the EggProvider's 60s "neko:idle" event. Pure transform
 * updates, pointer-events-none, z-30. Charming beats elaborate.
 */

type Pose = "hidden" | "run" | "sit" | "sleep";

export default function Mascot() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Lets EggProvider know the mascot handles the idle nap visual.
    document.documentElement.dataset.mascot = "1";

    const s = {
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      face: 1,
      pose: "hidden" as Pose,
      lastMove: 0,
      seen: false,
    };
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      s.tx = e.clientX;
      s.ty = e.clientY;
      s.lastMove = performance.now();
      if (!s.seen) {
        // First sighting: walk in from the bottom edge below the cursor.
        s.seen = true;
        s.x = e.clientX;
        s.y = window.innerHeight + 60;
      }
      if (s.pose === "sleep") s.pose = "sit"; // wake up
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const onIdle = () => {
      if (s.seen) s.pose = "sleep";
    };
    window.addEventListener("neko:idle", onIdle);

    const apply = () => {
      el.style.transform = `translate3d(${s.x - 18}px, ${s.y - 20}px, 0)`;
      el.dataset.pose = s.pose;
      el.style.opacity = s.pose === "hidden" ? "0" : "1";
      const svg = el.firstElementChild as HTMLElement | null;
      if (svg) svg.style.transform = `scaleX(${s.face})`;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!s.seen) return;
      if (s.pose === "sleep") {
        apply();
        return;
      }
      const dx = s.tx - s.x;
      const dy = s.ty + 28 - s.y; // settle slightly below the cursor
      const dist = Math.hypot(dx, dy);
      if (dist > 80) {
        s.pose = "run";
        s.face = dx < 0 ? -1 : 1;
        s.x += dx * 0.05;
        s.y += dy * 0.05;
      } else if (now - s.lastMove > 5000 || dist <= 80) {
        s.pose = "sit";
      }
      apply();
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("neko:idle", onIdle);
      delete document.documentElement.dataset.mascot;
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      data-pose="hidden"
      className="neko-mascot fixed top-0 left-0 z-30 pointer-events-none opacity-0 w-9"
      style={{ willChange: "transform" }}
    >
      {/* Original mini-cat: the NekoClub head mark + a simple magenta body. */}
      <svg viewBox="0 0 32 46" width="36" height="52" aria-hidden>
        <path
          d="M25 38 Q33 36 30 28"
          stroke="#D1126B"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="15" cy="38" rx="9.5" ry="7" fill="#D1126B" />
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
      <span className="mascot-zzz absolute -top-3 -right-1 text-xs font-bold text-foreground select-none">
        z<span className="text-[10px]">z</span>
      </span>
    </div>
  );
}
