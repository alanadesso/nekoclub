"use client";

import { useEffect, useRef } from "react";
import { registerFx, type BurstOpts } from "@/lib/fx";

/**
 * The one shared effects overlay: a fixed, full-viewport, pointer-events-none
 * canvas. Hand-rolled particles (emoji glyphs + palette confetti rects), an
 * original cat fly-by with a rainbow trail, and emoji zoomies. The rAF loop
 * only runs while something is alive. DPR-aware, resize-safe.
 *
 * Reduced motion: bursts collapse to a brief static sparkle fade at the
 * point; flyby/zoomies skip the animation entirely (callers still mark eggs).
 */

const PALETTE = ["#FF2E9B", "#C8FF2E", "#14215A", "#FFFFFF"];

const GLYPHS: Record<BurstOpts["kind"], string[]> = {
  hearts: ["💖", "💗", "💕"],
  paws: ["🐾"],
  confetti: ["🐱", "✦"], // mostly rects — glyphs sprinkled in
  sparkle: ["✨", "⭐", "🌟"],
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  g: number; // gravity px/s²
  rot: number;
  vr: number; // spin rad/s
  life: number; // 1 → 0
  decay: number; // life units per second
  size: number;
  glyph?: string;
  color?: string;
  delay: number; // seconds before activation (zoomies stagger)
};

type Flyby = { t: number; y: number };

// Same original cat-head mark as /public/cat-cursor.svg (CC0, ours).
const HEAD_PATH = "M8 14 L5 4 L13 11 Q16 9.5 19 11 L27 4 L24 14 Q26 22 16 27 Q6 22 8 14 Z";

export default function FxCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cctx = canvas.getContext("2d");
    if (!cctx) return;

    let W = 0;
    let H = 0;
    let raf = 0;
    let running = false;
    let last = 0;
    const parts: Particle[] = [];
    const flys: Flyby[] = [];
    const head = typeof Path2D !== "undefined" ? new Path2D(HEAD_PATH) : null;

    const reduced = () =>
      typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas!.width = Math.floor(W * dpr);
      canvas!.height = Math.floor(H * dpr);
      cctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    function start() {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }

    function drawFlyby(f: Flyby, dt: number): boolean {
      f.t += dt;
      const p = f.t / 2.5;
      if (p >= 1) return false;
      const x = -140 + p * (W + 300);
      const y = f.y + Math.sin(p * 8) * 14;
      // rainbow trail bands (palette colors — never the copyrighted sprite)
      const bands = ["#FF2E9B", "#FFFFFF", "#C8FF2E"];
      cctx!.globalAlpha = 0.85;
      for (let bi = 0; bi < bands.length; bi++) {
        cctx!.fillStyle = bands[bi];
        cctx!.fillRect(x - 175, y - 11 + bi * 8 + Math.sin(p * 22 + bi * 2) * 1.6, 160, 7);
      }
      cctx!.globalAlpha = 1;
      // original magenta cat head (our cursor mark, drawn as a canvas path)
      if (head) {
        cctx!.save();
        cctx!.translate(x - 14, y - 24);
        cctx!.scale(1.6, 1.6);
        cctx!.fillStyle = "#FF2E9B";
        cctx!.fill(head);
        cctx!.lineWidth = 1.5;
        cctx!.lineJoin = "round";
        cctx!.strokeStyle = "#FFFFFF";
        cctx!.stroke(head);
        cctx!.fillStyle = "#FFFFFF";
        cctx!.beginPath();
        cctx!.arc(12.5, 16, 1.1, 0, Math.PI * 2);
        cctx!.arc(19.5, 16, 1.1, 0, Math.PI * 2);
        cctx!.fill();
        cctx!.restore();
      }
      // a little stardust behind the trail
      if (Math.random() < 0.25) {
        parts.push({
          x: x - 180,
          y: y + (Math.random() - 0.5) * 26,
          vx: -40,
          vy: (Math.random() - 0.5) * 30,
          g: 0,
          rot: 0,
          vr: 0,
          life: 1,
          decay: 2,
          size: 10,
          glyph: "✦",
          delay: 0,
        });
      }
      return true;
    }

    function tick(now: number) {
      const dt = Math.min((now - last) / 1000, 0.033);
      last = now;
      cctx!.clearRect(0, 0, W, H);

      for (let i = flys.length - 1; i >= 0; i--) {
        if (!drawFlyby(flys[i], dt)) flys.splice(i, 1);
      }

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        if (p.delay > 0) {
          p.delay -= dt;
          continue;
        }
        p.life -= dt * p.decay;
        if (p.life <= 0 || p.x < -120 || p.x > W + 120 || p.y > H + 100) {
          parts.splice(i, 1);
          continue;
        }
        p.vy += p.g * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        cctx!.globalAlpha = Math.max(0, Math.min(1, p.life * 1.4));
        cctx!.save();
        cctx!.translate(p.x, p.y);
        cctx!.rotate(p.rot);
        if (p.glyph) {
          cctx!.font = `${p.size}px serif`;
          cctx!.textAlign = "center";
          cctx!.textBaseline = "middle";
          cctx!.fillText(p.glyph, 0, 0);
        } else {
          cctx!.fillStyle = p.color ?? "#FF2E9B";
          cctx!.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        cctx!.restore();
      }
      cctx!.globalAlpha = 1;

      if (parts.length || flys.length) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
        cctx!.clearRect(0, 0, W, H);
      }
    }

    registerFx({
      burst({ x, y, kind, count = 14 }) {
        const n = Math.min(count, 80);
        const rm = reduced();
        const glyphs = GLYPHS[kind];
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2;
          const sp = rm ? 0 : 130 + Math.random() * 260;
          // confetti is mostly palette rects with the odd glyph sprinkled in
          const useRect = kind === "confetti" && Math.random() < 0.75;
          parts.push({
            x: x + (rm ? (Math.random() - 0.5) * 36 : 0),
            y: y + (rm ? (Math.random() - 0.5) * 24 : 0),
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp - (rm ? 0 : 150),
            g: rm ? 0 : 430,
            rot: Math.random() * Math.PI * 2,
            vr: rm ? 0 : (Math.random() - 0.5) * 9,
            life: 1,
            decay: rm ? 1.5 : 0.85 + Math.random() * 0.5,
            size: 11 + Math.random() * 10,
            glyph: useRect ? undefined : glyphs[i % glyphs.length],
            color: PALETTE[i % PALETTE.length],
            delay: 0,
          });
        }
        start();
      },

      flyby() {
        if (reduced()) return; // calm fallback: caller still marks the egg
        flys.push({ t: 0, y: H * (0.22 + Math.random() * 0.18) });
        start();
      },

      zoomies() {
        if (reduced()) return; // calm fallback: caller still marks the egg
        const cats = ["🐈", "🐈‍⬛", "😼", "🙀", "😹", "🐈"];
        for (let i = 0; i < cats.length; i++) {
          const ltr = i % 2 === 0;
          parts.push({
            x: ltr ? -60 : W + 60,
            y: H * (0.15 + 0.13 * i),
            vx: (ltr ? 1 : -1) * (950 + Math.random() * 500),
            vy: 0,
            g: 0,
            rot: 0,
            vr: 0,
            life: 3,
            decay: 0.4,
            size: 30,
            glyph: cats[i],
            delay: i * 0.12,
          });
        }
        start();
      },
    });

    return () => {
      registerFx(null);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="fixed inset-0 z-[60] pointer-events-none"
    />
  );
}
