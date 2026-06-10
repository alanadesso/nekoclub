"use client";

import { useReveal } from "@/lib/useReveal";

type Tone = "magenta" | "lime" | "navy";

/**
 * Oversized one-word divider band ("MEOW", "CHONK", "ZOOMIES"…). Letters
 * stagger-rise as the band scrolls into view (pure CSS transitions with a
 * per-letter transition-delay — deterministic, hydration-safe). The wrapper
 * carries the accessible label; letter spans are aria-hidden decoration.
 */
export default function KineticDivider({
  word,
  tone = "lime",
  className,
}: {
  word: string;
  tone?: Tone;
  className?: string;
}) {
  const [ref, visible] = useReveal<HTMLDivElement>();
  const letters = Array.from(word);
  return (
    <div
      ref={ref}
      role="img"
      aria-label={word}
      data-tone={tone}
      // Egg engine hook: triple-tapping a divider word triggers zoomies
      // (the touch path for the typed "zoomies" egg).
      data-kinetic-divider
      className={`sticker-panel my-10 px-4 py-6 sm:py-8 text-center overflow-hidden${
        visible ? " is-revealed" : ""
      }${className ? ` ${className}` : ""}`}
    >
      <span
        aria-hidden
        className="kinetic-display inline-block whitespace-nowrap"
        style={{ "--kinetic-size": "clamp(2.5rem, 8vw, 5.5rem)" } as React.CSSProperties}
      >
        {letters.map((ch, i) => (
          <span
            key={`${ch}-${i}`}
            className="kd-letter"
            style={{ transitionDelay: `${i * 45}ms` }}
          >
            {ch === " " ? " " : ch}
          </span>
        ))}
      </span>
    </div>
  );
}
