"use client";

import { useEffect, useState } from "react";
import { useReveal } from "@/lib/useReveal";

/**
 * GIF media box: shows the still (`thumbnail`) first and swaps to the animated
 * `url` once the card is near the viewport — keeps the wall light. Under
 * prefers-reduced-motion the still stays put with a "▶ play" opt-in button.
 * Plain <img> on purpose: remote GIFs, and images are unoptimized anyway.
 */
export default function GifCard({
  url,
  thumbnail,
  alt,
  width,
  height,
}: {
  url: string;
  thumbnail: string | null;
  alt: string;
  width: number | null;
  height: number | null;
}) {
  const [ref, inView] = useReveal<HTMLDivElement>({ rootMargin: "200px 0px" });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [optIn, setOptIn] = useState(false);

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const still = thumbnail ?? url;
  const playing = optIn || (inView && !reducedMotion) || !thumbnail;
  const ratio = width && height ? width / height : undefined;

  return (
    <div
      ref={ref}
      className={`relative bg-surface-2 ${ratio ? "" : "aspect-video"}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={playing ? url : still}
        alt={alt}
        loading="lazy"
        className="w-full h-full object-cover"
        style={ratio ? { aspectRatio: ratio } : undefined}
      />
      <span className="sticker-chip absolute top-2 left-2 bg-secondary text-[#14215A] border-[#14215A]">
        GIF
      </span>
      {reducedMotion && !optIn && thumbnail && (
        <button
          type="button"
          onClick={() => setOptIn(true)}
          className="sticker-chip absolute inset-0 m-auto w-fit h-fit bg-surface text-foreground"
          aria-label="Play GIF animation"
        >
          ▶ play
        </button>
      )}
    </div>
  );
}
