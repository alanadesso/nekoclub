"use client";

import { useEffect, useRef } from "react";
import { fx } from "@/lib/fx";
import { sfx } from "@/lib/sfx";
import type { StickerItem } from "@/components/StickerModeToggle";

/**
 * Physics sticker mode: a fixed overlay where up to 18 feed photos become
 * throwable sticker cards. Hand-rolled semi-implicit Euler in one rAF loop:
 * dragging tracks the pointer through a stiff spring (k≈300, c≈25); release
 * inherits the mean velocity of the last 5 pointer samples; viewport walls
 * bounce with restitution 0.6; friction ~0.985/frame; rotation couples to vx;
 * overlapping cards gently repel so piles look organic. The loop sleeps when
 * every card is at rest. Transform-only updates. Esc / ✕ closes; body scroll
 * is locked while open.
 *
 * Reduced motion: stickers scatter + drag directly under the pointer — no
 * springs, no inertia, no bounce.
 */

const CARD_W = 140;
const CARD_H = 172;

type Body = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  dragging: boolean;
  tx: number; // spring target while dragging
  ty: number;
  samples: { x: number; y: number; t: number }[];
  el: HTMLDivElement | null;
};

/** Deterministic per-index scatter (runs client-side only, in an effect). */
function seeded(seed: number): () => number {
  let s = (seed * 9301 + 49297) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export default function StickerBoard({
  items,
  onClose,
}: {
  items: StickerItem[];
  onClose: () => void;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const bodiesRef = useRef<Body[]>([]);

  // Body scroll lock while the board is open.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Esc closes.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Scatter + physics loop.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const cards = Array.from(root.querySelectorAll<HTMLDivElement>("[data-sticker]"));
    const W = () => window.innerWidth;
    const H = () => window.innerHeight;

    const bodies: Body[] = cards.map((el, i) => {
      const rand = seeded(i + 1);
      const b: Body = {
        x: 24 + rand() * Math.max(60, W() - CARD_W - 48),
        y: 70 + rand() * Math.max(60, H() - CARD_H - 110),
        vx: 0,
        vy: 0,
        rot: (rand() - 0.5) * 22,
        dragging: false,
        tx: 0,
        ty: 0,
        samples: [],
        el,
      };
      el.style.visibility = "visible";
      el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(${b.rot}deg)`;
      return b;
    });
    bodiesRef.current = bodies;

    let raf = 0;
    let running = false;
    let last = 0;
    let calmFrames = 0;

    const apply = (b: Body) => {
      b.el!.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(${b.rot}deg)`;
    };

    const start = () => {
      if (running || reduced) return;
      running = true;
      calmFrames = 0;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      let calm = true;

      for (const b of bodies) {
        if (b.dragging) {
          // Stiff spring toward the pointer: k≈300, c≈25 (semi-implicit Euler).
          const ax = 300 * (b.tx - b.x) - 25 * b.vx;
          const ay = 300 * (b.ty - b.y) - 25 * b.vy;
          b.vx += ax * dt;
          b.vy += ay * dt;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          calm = false;
        } else {
          b.vx *= 0.985;
          b.vy *= 0.985;
          b.x += b.vx * dt;
          b.y += b.vy * dt;

          // Walls — bounce with restitution 0.6; a hard slam pops.
          const maxX = W() - CARD_W;
          const maxY = H() - CARD_H;
          const slam = Math.hypot(b.vx, b.vy) > 900;
          if (b.x < 0) {
            b.x = 0;
            b.vx = -b.vx * 0.6;
            if (slam) hitWall(0 + 10, b.y + CARD_H / 2);
          } else if (b.x > maxX) {
            b.x = maxX;
            b.vx = -b.vx * 0.6;
            if (slam) hitWall(W() - 10, b.y + CARD_H / 2);
          }
          if (b.y < 0) {
            b.y = 0;
            b.vy = -b.vy * 0.6;
            if (slam) hitWall(b.x + CARD_W / 2, 10);
          } else if (b.y > maxY) {
            b.y = maxY;
            b.vy = -b.vy * 0.6;
            if (slam) hitWall(b.x + CARD_W / 2, H() - 10);
          }
          if (Math.hypot(b.vx, b.vy) > 2) calm = false;
        }
        // Rotation couples to horizontal velocity.
        const targetRot = Math.max(-16, Math.min(16, b.vx * 0.02));
        b.rot += (targetRot - b.rot) * Math.min(1, dt * 6);
      }

      // Gentle repulsion when cards overlap heavily (>~60%) — organic piles.
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          if (Math.abs(dx) < CARD_W * 0.4 && Math.abs(dy) < CARD_H * 0.4) {
            const len = Math.hypot(dx, dy) || 1;
            const push = 26;
            const px = (dx / len) * push;
            const py = (dy / len) * push;
            if (!a.dragging) {
              a.vx -= px;
              a.vy -= py;
            }
            if (!b.dragging) {
              b.vx += px;
              b.vy += py;
            }
            calm = false;
          }
        }
      }

      for (const b of bodies) apply(b);

      calmFrames = calm ? calmFrames + 1 : 0;
      if (calmFrames >= 60) {
        running = false; // everyone's asleep — pause the loop
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const hitWall = (x: number, y: number) => {
      sfx.play("pop");
      fx.burst({ x, y, kind: "paws", count: 6 });
    };

    // Pointer handling (mouse + touch unified via pointer capture).
    const onDown = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLDivElement>("[data-sticker]");
      if (!el) return;
      const b = bodies.find((bb) => bb.el === el);
      if (!b) return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      b.dragging = true;
      b.tx = b.x;
      b.ty = b.y;
      b.samples = [];
      // Keep the grab offset by shifting the spring target, not the card.
      const grabDX = e.clientX - b.x;
      const grabDY = e.clientY - b.y;
      el.dataset.grab = `${grabDX}:${grabDY}`;
      el.style.zIndex = "10";
      start();
    };

    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLDivElement>("[data-sticker]");
      if (!el) return;
      const b = bodies.find((bb) => bb.el === el && bb.dragging);
      if (!b) return;
      const [gx, gy] = (el.dataset.grab ?? "70:86").split(":").map(Number);
      b.tx = e.clientX - gx;
      b.ty = e.clientY - gy;
      if (reduced) {
        // Calm path: position follows the pointer directly. No springs.
        b.x = b.tx;
        b.y = b.ty;
        apply(b);
      } else {
        const t = performance.now();
        b.samples.push({ x: e.clientX, y: e.clientY, t });
        if (b.samples.length > 5) b.samples.shift();
      }
    };

    const onUp = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLDivElement>("[data-sticker]");
      if (!el) return;
      const b = bodies.find((bb) => bb.el === el && bb.dragging);
      if (!b) return;
      b.dragging = false;
      el.style.zIndex = "";
      if (reduced || b.samples.length < 2) {
        b.vx = 0;
        b.vy = 0;
        return;
      }
      // Release velocity = mean of the last pointer samples (px/s), clamped.
      const first = b.samples[0];
      const lastS = b.samples[b.samples.length - 1];
      const dtms = Math.max(16, lastS.t - first.t);
      b.vx = Math.max(-2600, Math.min(2600, ((lastS.x - first.x) / dtms) * 1000));
      b.vy = Math.max(-2600, Math.min(2600, ((lastS.y - first.y) / dtms) * 1000));
      start();
    };

    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onUp);
    start();

    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
    };
  }, [items]);

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Sticker mode — throw the cat photos around"
      className="fixed inset-0 z-50 bg-background/85 backdrop-blur-[2px]"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close sticker mode"
        className="sticker-chip sticker-chip--int absolute top-4 right-4 z-20 bg-surface text-foreground"
      >
        ✕ close
      </button>
      <p className="absolute top-5 left-4 z-0 font-mono text-xs uppercase tracking-[0.18em] text-muted select-none">
        🧶 sticker mode — grab &amp; throw
      </p>
      {items.slice(0, 18).map((it) => (
        <div
          key={it.id}
          data-sticker
          className="sticker-card absolute top-0 left-0 bg-surface p-1.5 select-none"
          style={{
            width: CARD_W,
            visibility: "hidden",
            touchAction: "none",
            willChange: "transform",
            cursor: "grab",
            transition: "none", // physics owns the transform — no CSS easing
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={it.src}
            alt={it.title}
            width={CARD_W - 12}
            height={118}
            draggable={false}
            className="w-full h-[118px] object-cover rounded-[8px] pointer-events-none"
          />
          <p className="font-mono text-[10px] leading-tight mt-1 px-0.5 truncate text-foreground/80">
            {it.title}
          </p>
        </div>
      ))}
    </div>
  );
}
