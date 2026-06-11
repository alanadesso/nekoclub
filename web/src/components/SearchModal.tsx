"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";

type SearchEntry = {
  title: string;
  href: string;
  section: string;
  keywords: string[];
};

// ── Scoring ───────────────────────────────────────────────────────────────────

function scoreEntry(entry: SearchEntry, q: string): number {
  const lq = q.toLowerCase();
  const lt = entry.title.toLowerCase();
  if (lt === lq) return 100;
  if (lt.startsWith(lq)) return 80;
  if (lt.split(/\s+/).some((w) => w.startsWith(lq))) return 60;
  if (lt.includes(lq)) return 40;
  if (entry.keywords.some((k) => k.toLowerCase().includes(lq))) return 20;
  if (entry.href.includes(lq)) return 10;
  return 0;
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function SearchModal() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Open via custom event (from NavMenu search button) or Ctrl/Cmd+K.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        // Bail when typing in a text field.
        const tag = (e.target as HTMLElement).tagName;
        const isEditable = tag === "INPUT" || tag === "TEXTAREA" || (e.target as HTMLElement).isContentEditable;
        if (isEditable) return;
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    document.addEventListener("keydown", onKey);
    window.addEventListener("neko:open-search", onOpen);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("neko:open-search", onOpen);
    };
  }, []);

  // Fetch index lazily on first open.
  useEffect(() => {
    if (open && index === null) {
      fetch("/search-index.json")
        .then((r) => r.json())
        .then((data: SearchEntry[]) => setIndex(data))
        .catch(() => setIndex([]));
    }
  }, [open, index]);

  // Focus input when opened; reset state on close.
  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      setQuery("");
      setCursor(0);
    }
  }, [open]);

  // Lock body scroll while open.
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  // Score + filter results (max 14).
  const results = useMemo(() => {
    if (!index || !query.trim()) return [];
    return index
      .map((e) => ({ ...e, _score: scoreEntry(e, query.trim()) }))
      .filter((e) => e._score > 0)
      .sort((a, b) => b._score - a._score)
      .slice(0, 14);
  }, [index, query]);

  // Group by section.
  const sections = useMemo(() => {
    const map = new Map<string, (typeof results)[number][]>();
    for (const r of results) {
      if (!map.has(r.section)) map.set(r.section, []);
      map.get(r.section)!.push(r);
    }
    return map;
  }, [results]);

  const onInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(c + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(c - 1, 0));
    } else if (e.key === "Enter") {
      const hit = results[cursor];
      if (hit) {
        window.location.href = hit.href;
        close();
      }
    } else if (e.key === "Escape") {
      close();
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[6svh] sm:pt-[12vh] px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#14215A]/60"
        aria-hidden
        onClick={close}
      />

      {/* Dialog */}
      <div
        role="dialog"
        aria-label="Search NekoClub"
        aria-modal
        className="relative w-full max-w-lg bg-surface border-[3px] border-border rounded-[18px] shadow-[5px_6px_0_var(--sticker-shadow)] overflow-hidden"
      >
        {/* Input row */}
        <div className="flex items-center gap-2 border-b-[3px] border-border px-4 py-3">
          <span aria-hidden className="text-lg">🔍</span>
          <input
            ref={inputRef}
            type="search"
            placeholder="Search NekoClub…"
            value={query}
            aria-label="Search"
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => {
              setQuery(e.target.value);
              setCursor(0);
            }}
            onKeyDown={onInputKeyDown}
            className="flex-1 bg-transparent outline-none font-mono text-sm text-foreground placeholder:text-muted"
          />
          <kbd className="sticker-chip text-[10px] opacity-60 pointer-events-none">Esc</kbd>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto">
          {index === null && (
            <p className="text-muted font-mono text-xs text-center p-4">Loading…</p>
          )}

          {index !== null && query.trim() && results.length === 0 && (
            <p className="text-muted font-mono text-xs text-center p-4">
              No results for &ldquo;{query}&rdquo;
            </p>
          )}

          {index !== null && !query.trim() && (
            <p className="text-muted font-mono text-xs text-center p-4">
              Type to search breeds, foods, guides, games…
            </p>
          )}

          {results.length > 0 && (
            <div className="p-2">
              {[...sections.entries()].map(([section, items]) => (
                <div key={section} className="mb-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted px-2 py-1">
                    {section}
                  </p>
                  {items.map((item) => {
                    const globalIdx = results.indexOf(item);
                    return (
                      <a
                        key={item.href + item.title}
                        href={item.href}
                        onClick={close}
                        className={`block px-3 py-1.5 rounded-[8px] text-sm text-foreground transition-colors ${
                          globalIdx === cursor
                            ? "bg-secondary/40"
                            : "hover:bg-secondary/20"
                        }`}
                      >
                        {item.title}
                      </a>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer hint — keyboard shortcuts are meaningless on touch devices */}
        <div className="border-t-[3px] border-border px-4 py-2 hidden [@media(pointer:fine)]:flex gap-3 text-[10px] font-mono text-muted">
          <span><kbd className="font-mono">↑↓</kbd> navigate</span>
          <span><kbd className="font-mono">↵</kbd> open</span>
          <span><kbd className="font-mono">Esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
}
