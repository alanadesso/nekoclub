"use client";

// LiteEmbed — a click-to-load YouTube facade ("lite embed").
// Shows only the static thumbnail (i.ytimg.com) until the user explicitly
// presses play; only then is the privacy-enhanced youtube-nocookie.com iframe
// injected. Official platform embed = the legal way to show copyrighted
// trailers/music videos (playback + rights stay with YouTube/the uploader).
// Keyboard accessible (real <button>), ≥44px tap target, reduced-motion safe.

import { useState } from "react";

type LiteEmbedProps = {
  youtubeId: string;
  title: string;
  /** CSS aspect-ratio, e.g. "16/9" (default). */
  aspect?: string;
};

export default function LiteEmbed({ youtubeId, title, aspect = "16/9" }: LiteEmbedProps) {
  const [playing, setPlaying] = useState(false);
  const [thumbBroken, setThumbBroken] = useState(false);

  return (
    <div
      className="relative w-full overflow-hidden rounded-[10px] border-2 border-border bg-surface-2"
      style={{ aspectRatio: aspect }}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 h-full w-full cursor-pointer"
        >
          {thumbBroken ? (
            <span
              aria-hidden
              className="absolute inset-0 flex items-center justify-center bg-surface-2 text-5xl"
            >
              🎬
            </span>
          ) : (
            // Plain <img>: ytimg thumbnails are off-config for next/image and
            // this stays a zero-JS-cost facade until the user presses play.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              onError={() => setThumbBroken(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          {/* Centered play affordance — 48px ≥ the 44px minimum tap target. */}
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-border bg-primary text-white shadow-[3px_4px_0_var(--sticker-shadow)] motion-safe:transition-transform motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110"
          >
            <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
              <path d="M4 2.5v11l9-5.5-9-5.5z" />
            </svg>
          </span>
          <span className="sr-only">Play {title} (loads YouTube)</span>
        </button>
      )}
    </div>
  );
}
