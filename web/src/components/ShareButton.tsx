"use client";

import { useState } from "react";

/**
 * Tiny share chip: native Web Share API where available, clipboard copy as the
 * fallback (with a "copied!" flash). Everything is try/catch'd — a blocked
 * clipboard or a dismissed share sheet must never throw.
 */
export default function ShareButton({
  title,
  text,
  url,
  label = "share ↗",
  className = "",
}: {
  title?: string;
  text: string;
  url?: string; // absolute or site-relative; defaults to the current page
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    // Resolve relative urls against the live origin at click time.
    let resolved: string;
    try {
      resolved = url ? new URL(url, window.location.origin).toString() : window.location.href;
    } catch {
      resolved = window.location.href;
    }
    try {
      if (navigator.share) {
        await navigator.share({ title: title ?? text, text, url: resolved });
        return;
      }
    } catch {
      // Share sheet dismissed or unavailable — fall through to clipboard.
    }
    try {
      await navigator.clipboard?.writeText(`${text}\n${resolved}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard blocked (permissions / non-secure context) — stay quiet.
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      aria-label={title ? `Share: ${title}` : "Share"}
      className={`sticker-chip sticker-chip--int whitespace-nowrap ${
        copied ? "bg-secondary text-[#14215A] border-[#14215A]" : "bg-surface text-foreground"
      } ${className}`}
    >
      {copied ? "copied! 🐾" : label}
    </button>
  );
}
