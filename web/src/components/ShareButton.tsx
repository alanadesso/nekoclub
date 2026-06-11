"use client";

import { useEffect, useRef, useState } from "react";
import { shareIntents } from "@/lib/shareLinks";

/**
 * Tiny share chip: native Web Share API where available, clipboard copy as the
 * fallback (with a "copied!" flash). Everything is try/catch'd — a blocked
 * clipboard or a dismissed share sheet must never throw.
 *
 * With `menu`, the chip instead toggles a small popover of share intents
 * (X / Reddit / WhatsApp / Telegram / Facebook / Pinterest-with-media / Email
 * via lib/shareLinks) plus the native sheet (when available) and copy-link.
 * The popover only renders after a click, so SSR output is unchanged.
 */
export default function ShareButton({
  title,
  text,
  url,
  label = "share ↗",
  className = "",
  menu = false,
  media,
}: {
  title?: string;
  text: string;
  url?: string; // absolute or site-relative; defaults to the current page
  className?: string;
  label?: string;
  menu?: boolean; // popover with per-platform intents instead of the one-shot chip
  media?: string; // image url — unlocks the Pinterest intent in menu mode
}) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  const [canNative, setCanNative] = useState(false);
  // Captured when the menu opens with no explicit url (current page).
  const [pageUrl, setPageUrl] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // navigator.share is browser-only — detect in an effect, never during render.
  useEffect(() => {
    try {
      setCanNative(typeof navigator !== "undefined" && typeof navigator.share === "function");
    } catch {
      // Sandboxed/odd environments — keep the fallback items only.
    }
  }, []);

  // Escape + outside-click close the popover.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const resolveUrl = (): string => {
    try {
      return url ? new URL(url, window.location.origin).toString() : window.location.href;
    } catch {
      return typeof window !== "undefined" ? window.location.href : (url ?? "/");
    }
  };

  const copyLink = async (withText: boolean) => {
    const resolved = resolveUrl();
    try {
      await navigator.clipboard?.writeText(withText ? `${text}\n${resolved}` : resolved);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard blocked (permissions / non-secure context) — stay quiet.
    }
  };

  const nativeShare = async (): Promise<boolean> => {
    try {
      if (navigator.share) {
        await navigator.share({ title: title ?? text, text, url: resolveUrl() });
        return true;
      }
    } catch {
      // Share sheet dismissed or unavailable.
    }
    return false;
  };

  // ── Original one-shot chip (default; behaviour unchanged) ──────────────
  const share = async () => {
    if (await nativeShare()) return;
    await copyLink(true);
  };

  const chipClass = `sticker-chip sticker-chip--int whitespace-nowrap ${
    copied ? "bg-secondary text-[#14215A] border-[#14215A]" : "bg-surface text-foreground"
  } ${className}`;

  if (!menu) {
    return (
      <button
        type="button"
        onClick={share}
        aria-label={title ? `Share: ${title}` : "Share"}
        className={chipClass}
      >
        {copied ? "copied! 🐾" : label}
      </button>
    );
  }

  // ── Menu mode: popover with per-platform intents ───────────────────────
  const toggle = () => {
    setOpen((o) => {
      if (!o && !url) {
        try {
          setPageUrl(window.location.href);
        } catch {
          setPageUrl("/");
        }
      }
      return !o;
    });
  };

  const intents = open
    ? shareIntents({ url: url ?? pageUrl ?? "/", title: title ?? text, text, media })
    : [];

  const itemClass =
    "block w-full text-left text-sm font-semibold px-3 py-1.5 rounded-md text-foreground hover:bg-primary/10 hover:text-primary focus:outline-none focus-visible:bg-primary/10 focus-visible:text-primary";

  return (
    <div ref={rootRef} className="relative inline-block">
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-label={title ? `Share: ${title}` : "Share"}
        aria-haspopup="menu"
        aria-expanded={open}
        className={chipClass}
      >
        {copied ? "copied! 🐾" : label}
      </button>
      {open && (
        <div
          role="menu"
          aria-label={title ? `Share ${title}` : "Share"}
          className="sticker-panel absolute right-0 top-full mt-2 z-50 min-w-44 bg-surface p-1.5 flex flex-col gap-0.5 shadow-lg"
        >
          {canNative && (
            <button
              type="button"
              role="menuitem"
              onClick={async () => {
                setOpen(false);
                await nativeShare();
              }}
              className={itemClass}
            >
              share… 🐾
            </button>
          )}
          {intents.map((intent) => (
            <a
              key={intent.platform}
              role="menuitem"
              href={intent.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className={itemClass}
            >
              {intent.label}
            </a>
          ))}
          <button
            type="button"
            role="menuitem"
            onClick={async () => {
              await copyLink(false);
              setOpen(false);
            }}
            className={itemClass}
          >
            copy link
          </button>
        </div>
      )}
    </div>
  );
}
