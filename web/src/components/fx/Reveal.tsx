"use client";

import { useReveal } from "@/lib/useReveal";

type Variant = "rise" | "pop" | "tilt";

/**
 * Scroll-reveal wrapper: adds a reveal-* base class and toggles .is-revealed
 * when the wrapper enters the viewport. The motion itself lives in globals.css
 * (reveal-rise / reveal-pop / reveal-tilt) and collapses to "always visible"
 * under prefers-reduced-motion — no JS branching needed here.
 */
export default function Reveal({
  variant = "rise",
  delay = 0,
  className,
  children,
}: {
  variant?: Variant;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const [ref, visible] = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal-${variant}${visible ? " is-revealed" : ""}${className ? ` ${className}` : ""}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
