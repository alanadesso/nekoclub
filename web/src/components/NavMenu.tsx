"use client";

import { useState, useRef, useEffect, useCallback } from "react";

// ── Data ─────────────────────────────────────────────────────────────────────

type NavItem = { href: string; label: string };
type NavGroup = { id: string; label: string; items: NavItem[] };

// Direct top-level links always visible in the header.
const DIRECT: NavItem[] = [
  { href: "/", label: "Photos" },
  { href: "/videos", label: "Videos" },
  { href: "/news", label: "News" },
];

// Grouped dropdown menus — every route is reachable in ≤2 clicks.
const GROUPS: NavGroup[] = [
  {
    id: "play",
    label: "Play",
    items: [
      { href: "/catdle", label: "Catdle 🔤" },
      { href: "/quiz", label: "Quiz" },
      { href: "/random", label: "Random 🎲" },
      { href: "/litterbox", label: "🐾 Litter Box" },
    ],
  },
  {
    id: "guides",
    label: "Guides",
    items: [
      { href: "/breeds", label: "Breeds" },
      { href: "/tools", label: "Tools" },
      { href: "/culture", label: "Culture" },
      { href: "/can-cats-eat", label: "Can Cats Eat?" },
      { href: "/plants", label: "Plants" },
      { href: "/body-language", label: "Body Talk" },
      { href: "/cat-years", label: "Cat Years" },
      { href: "/sounds", label: "Sounds" },
      { href: "/legends", label: "Legends" },
      { href: "/names", label: "Names" },
      { href: "/coats", label: "Coats" },
      { href: "/zodiac", label: "Zodiac" },
      { href: "/links", label: "Links" },
    ],
  },
  {
    id: "shop",
    label: "Shop",
    items: [
      { href: "/gear", label: "Gear 🛍" },
      { href: "/brands", label: "Brands" },
    ],
  },
  {
    id: "japan-news",
    label: "Japan",
    items: [
      { href: "/news", label: "News" },
      { href: "/japan", label: "Japan" },
    ],
  },
];

// ── DropdownGroup ─────────────────────────────────────────────────────────────

function DropdownGroup({
  group,
  openId,
  setOpenId,
}: {
  group: NavGroup;
  openId: string | null;
  setOpenId: (id: string | null) => void;
}) {
  const open = openId === group.id;
  const panelId = `nav-panel-${group.id}`;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const close = useCallback(() => setOpenId(null), [setOpenId]);
  const toggle = () => setOpenId(open ? null : group.id);

  // Hover-intent: 180 ms delay to open, 250 ms grace on mouse-leave.
  const onMouseEnter = () => {
    if (hoverRef.current) clearTimeout(hoverRef.current);
    hoverRef.current = setTimeout(() => setOpenId(group.id), 180);
  };
  const onMouseLeave = () => {
    if (hoverRef.current) clearTimeout(hoverRef.current);
    hoverRef.current = setTimeout(close, 250);
  };

  // Arrow key navigation: Down from trigger → first item; Up/Down within list.
  const onTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpenId(group.id);
      requestAnimationFrame(() => {
        (panelRef.current?.querySelector("a") as HTMLElement | null)?.focus();
      });
    } else if (e.key === "Escape") {
      close();
      triggerRef.current?.focus();
    }
  };

  const onItemKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const items = Array.from(panelRef.current?.querySelectorAll("a") ?? []) as HTMLElement[];
    if (e.key === "ArrowDown") {
      e.preventDefault();
      items[idx + 1]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (idx === 0) triggerRef.current?.focus();
      else items[idx - 1]?.focus();
    } else if (e.key === "Escape") {
      close();
      triggerRef.current?.focus();
    }
  };

  // Click-outside to close.
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (
        !panelRef.current?.contains(e.target as Node) &&
        !triggerRef.current?.contains(e.target as Node)
      ) {
        close();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, close]);

  return (
    <div
      className="relative"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
        onKeyDown={onTriggerKeyDown}
        data-nav-trigger={group.id}
        className="sticker-chip sticker-chip--int whitespace-nowrap text-foreground"
      >
        {group.label} ▾
      </button>

      {open && (
        <div
          id={panelId}
          ref={panelRef}
          role="region"
          aria-label={`${group.label} links`}
          data-nav-dropdown={group.id}
          onMouseEnter={() => {
            if (hoverRef.current) clearTimeout(hoverRef.current);
          }}
          onMouseLeave={onMouseLeave}
          className="absolute top-full left-0 mt-1 z-20 bg-surface border-[3px] border-border rounded-[14px] p-2 min-w-[170px] flex flex-col gap-0.5 shadow-[4px_5px_0_var(--sticker-shadow)]"
        >
          {group.items.map((item, idx) => (
            <a
              key={item.href + item.label}
              href={item.href}
              onClick={close}
              onKeyDown={(e) => onItemKeyDown(e, idx)}
              className="sticker-chip sticker-chip--int text-foreground w-full min-h-11 inline-flex items-center"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Mobile accordion ──────────────────────────────────────────────────────────

function MobileSheet({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  // Close sheet on route change (native navigation).
  useEffect(() => {
    if (!open) setExpanded(null);
  }, [open]);

  // Lock scroll while sheet is open.
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Dismiss on Escape.
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-30 bg-[#14215A]/60"
        aria-hidden
        onClick={onClose}
      />
      {/* Sheet */}
      <div
        role="dialog"
        aria-label="Navigation menu"
        aria-modal
        className="fixed top-0 left-0 bottom-0 z-40 w-72 max-w-[85vw] bg-surface border-r-[3px] border-border overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 h-16 border-b-[3px] border-border">
          <span className="font-display font-extrabold text-xl text-foreground">Menu</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="sticker-chip sticker-chip--int text-foreground"
          >
            ✕
          </button>
        </div>

        {/* Direct links */}
        <div className="px-4 pt-4 flex flex-col gap-1">
          {DIRECT.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="sticker-chip sticker-chip--int text-foreground w-full min-h-11 inline-flex items-center"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Accordion groups */}
        <div className="px-4 pt-4 pb-8 flex flex-col gap-2">
          {GROUPS.map((group) => {
            const isOpen = expanded === group.id;
            return (
              <div key={group.id} className="sticker-panel" data-tone="navy">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpanded(isOpen ? null : group.id)}
                  className="w-full flex items-center justify-between px-3 py-3 min-h-11 font-mono text-xs uppercase tracking-[0.18em] text-[#f1effa]"
                >
                  {group.label}
                  <span aria-hidden>{isOpen ? "▴" : "▾"}</span>
                </button>
                {isOpen && (
                  <div className="flex flex-col gap-0.5 px-2 pb-2">
                    {group.items.map((item) => (
                      <a
                        key={item.href + item.label}
                        href={item.href}
                        onClick={onClose}
                        className="sticker-chip sticker-chip--int text-[#f1effa] w-full min-h-11 inline-flex items-center"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

// ── NavMenu (exported) ────────────────────────────────────────────────────────

function openSearch() {
  window.dispatchEvent(new Event("neko:open-search"));
}

export default function NavMenu() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Global Escape key to close any open dropdown.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenId(null);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      {/* ── Desktop nav ── */}
      <div className="hidden md:flex items-center gap-1.5" role="navigation" aria-label="Main">
        {/* Direct links */}
        {DIRECT.map((item) => (
          <a
            key={item.href}
            href={item.href}
            data-magnetic
            className="sticker-chip sticker-chip--int whitespace-nowrap text-foreground"
          >
            {item.label}
          </a>
        ))}

        {/* Dropdown groups */}
        {GROUPS.map((group) => (
          <DropdownGroup
            key={group.id}
            group={group}
            openId={openId}
            setOpenId={setOpenId}
          />
        ))}

        {/* Search button */}
        <button
          type="button"
          aria-label="Search (Ctrl+K)"
          onClick={openSearch}
          data-magnetic
          className="sticker-chip sticker-chip--int whitespace-nowrap text-foreground"
        >
          🔍 Search
        </button>
      </div>

      {/* ── Mobile: hamburger + sheet ── */}
      <div className="flex md:hidden items-center gap-1.5">
        <button
          type="button"
          aria-label="Search"
          onClick={openSearch}
          className="sticker-chip sticker-chip--int text-foreground min-h-11 min-w-11 inline-flex items-center justify-center"
        >
          🔍
        </button>
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
          className="sticker-chip sticker-chip--int text-foreground min-h-11 min-w-11 inline-flex items-center justify-center"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      <MobileSheet open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
