"use client";

import { useEffect } from "react";

/**
 * CursorFx — a trailing paw-ring that lerp-follows the pointer and reacts to
 * interactive elements, plus a gentle magnetic pull on [data-magnetic] chips.
 *
 * Desktop-only by design: mounts nothing without a fine pointer, and respects
 * prefers-reduced-motion. The base cat-head/paw cursors stay pure CSS.
 */
export default function CursorFx() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ring = document.createElement("div");
    ring.className = "cursor-ring";
    ring.setAttribute("aria-hidden", "true");
    document.body.appendChild(ring);

    let px = -100;
    let py = -100;
    let x = -100;
    let y = -100;
    let scale = 1;
    let targetScale = 1;
    let raf = 0;
    let idleFrames = 0;
    let magnet: HTMLElement | null = null;

    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      idleFrames = 0;
      if (!raf) raf = requestAnimationFrame(tick);

      const el = (e.target as Element | null)?.closest?.(
        "a, button, [role='button'], summary, [data-magnetic]",
      );
      targetScale = el ? 1.9 : 1;
      ring.classList.toggle("cursor-ring--hot", Boolean(el));

      const nextMagnet =
        el instanceof HTMLElement && el.hasAttribute("data-magnetic") ? el : null;
      if (magnet && magnet !== nextMagnet) magnet.style.transform = "";
      magnet = nextMagnet;
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
        magnet.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      }
    };

    const onDown = () => {
      targetScale = 0.7;
    };
    const onUp = () => {
      targetScale = magnet ? 1.9 : 1;
    };

    const tick = () => {
      x += (px - x) * 0.22;
      y += (py - y) * 0.22;
      scale += (targetScale - scale) * 0.2;
      ring.style.transform = `translate3d(${x - 18}px, ${y - 18}px, 0) scale(${scale.toFixed(3)})`;
      // park the loop once the ring has settled on the pointer
      if (Math.abs(px - x) < 0.3 && Math.abs(py - y) < 0.3 && ++idleFrames > 30) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      if (raf) cancelAnimationFrame(raf);
      if (magnet) magnet.style.transform = "";
      ring.remove();
    };
  }, []);

  return null;
}
