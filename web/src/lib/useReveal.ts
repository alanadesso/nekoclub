"use client";

import { useEffect, useRef, useState } from "react";

/**
 * In-viewport hook for reveal/stagger effects. Returns a ref to attach and a
 * boolean that flips true when the element enters the viewport.
 *
 * Fail-soft: if IntersectionObserver is unavailable (old browsers, some bots)
 * the element is treated as visible immediately — content is never hidden.
 */
export function useReveal<T extends HTMLElement>(opts?: {
  once?: boolean;
  rootMargin?: string;
}): [React.RefObject<T | null>, boolean] {
  const { once = true, rootMargin = "0px 0px -8% 0px" } = opts ?? {};
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) io.disconnect();
          } else if (!once) {
            setVisible(false);
          }
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, rootMargin]);

  return [ref, visible];
}
