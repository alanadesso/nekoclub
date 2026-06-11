"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

// The physics board is heavy-ish and pure whimsy — load it only when the
// chip is first toggled on (next/dynamic, ssr:false, no SSR cost).
const StickerBoard = dynamic(() => import("@/components/fx/StickerBoard"), {
  ssr: false,
});

export type StickerItem = { id: number; src: string; title: string };

/** "🧶 sticker mode" chip next to the feed heading. */
export default function StickerModeToggle({ items }: { items: StickerItem[] }) {
  const [open, setOpen] = useState(false);
  if (items.length === 0) return null;
  return (
    <>
      <button
        type="button"
        data-magnetic
        onClick={() => setOpen(true)}
        className="sticker-chip sticker-chip--int text-foreground"
      >
        🧶 sticker mode
      </button>
      {open && <StickerBoard items={items} onClose={() => setOpen(false)} />}
    </>
  );
}
