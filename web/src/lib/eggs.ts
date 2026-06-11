// Easter-egg engine — plain module, persisted under localStorage "neko-eggs"
// as {"v":1,"found":{[id]:"ISO date"}}. markFound() is the single celebration
// point: first-time finds fire a window event (EggProvider shows the toast),
// a sparkle burst, and the "tada" jingle. Every storage access is try/catch'd
// (private browsing must never crash an egg).

import { fx } from "@/lib/fx";
import { sfx } from "@/lib/sfx";

export type EggId =
  | "konami"
  | "meow-mode"
  | "nine-lives"
  | "deep-scroll"
  | "console-cat"
  | "zoomies"
  | "sleepy"
  | "flyby"
  | "first-boop"
  | "litterbox"
  | "caturday"
  | "idle-cat"
  | "peek";

export const EGGS: ReadonlyArray<{ id: EggId; name: string; emoji: string; hint: string }> = [
  {
    id: "konami",
    name: "Old School Cat",
    emoji: "🕹️",
    hint: "Old gamers know the way… or tap the hero cat like you mean it (ten times).",
  },
  {
    id: "meow-mode",
    name: "The Magic Word",
    emoji: "🐱",
    hint: "Say the magic word. Type it, actually. Anywhere on the page.",
  },
  {
    id: "nine-lives",
    name: "Nine Lives",
    emoji: "💫",
    hint: "The logo has lives to spare. Nine, to be exact. Spend them quickly.",
  },
  {
    id: "deep-scroll",
    name: "Bottom Feeder",
    emoji: "🕳️",
    hint: "How low can you go? All the way down. Keep going.",
  },
  {
    id: "console-cat",
    name: "Console Cat",
    emoji: "💻",
    hint: "Developers: the console misses you. Something in there says meow().",
  },
  {
    id: "zoomies",
    name: "The 3am Special",
    emoji: "💨",
    hint: "Type what cats do at 3am… or triple-tap one of the big loud words.",
  },
  {
    id: "sleepy",
    name: "Night Shift",
    emoji: "🌙",
    hint: "Visit while the cats are dreaming — late, late at night.",
  },
  {
    id: "flyby",
    name: "Rainbow Visitor",
    emoji: "🌈",
    hint: "Sometimes, if you scroll long enough, something rainbow happens.",
  },
  {
    id: "first-boop",
    name: "First Boop",
    emoji: "🐽",
    hint: "Every photo on the wall has a snoot. Boop it.",
  },
  {
    id: "litterbox",
    name: "Home Base",
    emoji: "📦",
    hint: "You're standing in it.",
  },
  {
    id: "caturday",
    name: "Caturday",
    emoji: "🎉",
    hint: "Come back on the best day of the week.",
  },
  {
    id: "idle-cat",
    name: "Do Nothing",
    emoji: "😴",
    hint: "Do nothing. Seriously — nothing at all, for a whole minute.",
  },
  {
    id: "peek",
    name: "Peek-a-Boop",
    emoji: "👀",
    hint: "Watch the edges of your screen. Someone gets curious. Catch them.",
  },
];

const KEY = "neko-eggs";

type Store = { v: 1; found: Partial<Record<EggId, string>> };

const subs = new Set<() => void>();

function read(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Store>;
      if (parsed && typeof parsed === "object" && parsed.found && typeof parsed.found === "object") {
        return { v: 1, found: parsed.found };
      }
    }
  } catch {
    /* fall through */
  }
  return { v: 1, found: {} };
}

function write(s: Store): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* private browsing — eggs just won't persist */
  }
}

function emit(): void {
  for (const cb of subs) cb();
}

/** Marks an egg found. Returns true only the FIRST time (and celebrates). */
export function markFound(id: EggId): boolean {
  if (typeof window === "undefined") return false;
  const s = read();
  if (s.found[id]) return false;
  s.found[id] = new Date().toISOString();
  write(s);
  emit();
  // Celebrate (first time only). The burst falls back to a calm static
  // sparkle under prefers-reduced-motion inside FxCanvas.
  try {
    fx.burst({ x: window.innerWidth / 2, y: window.innerHeight * 0.3, kind: "sparkle", count: 16 });
  } catch {
    /* no-op */
  }
  sfx.play("tada");
  try {
    window.dispatchEvent(new CustomEvent<{ id: EggId }>("neko:egg-found", { detail: { id } }));
  } catch {
    /* no-op */
  }
  return true;
}

export function getFound(): Partial<Record<EggId, string>> {
  if (typeof window === "undefined") return {};
  return read().found;
}

export function isFound(id: EggId): boolean {
  return Boolean(getFound()[id]);
}

export function subscribe(cb: () => void): () => void {
  subs.add(cb);
  return () => {
    subs.delete(cb);
  };
}

// ── Stats & timeline helpers ─────────────────────────────────────────────────

export type TimelineEntry = { egg: (typeof EGGS)[number]; isoDate: string };

/** All found eggs sorted chronologically (oldest first). */
export function getTimeline(): TimelineEntry[] {
  const found = getFound();
  return EGGS.filter((egg) => found[egg.id])
    .map((egg) => ({ egg, isoDate: found[egg.id]! }))
    .sort((a, b) => new Date(a.isoDate).getTime() - new Date(b.isoDate).getTime());
}

export type EggStats = {
  count: number;
  total: number;
  firstIso: string | null;
  latestIso: string | null;
  daysCollecting: number | null;
};

/** Summary stats derived from localStorage — safe to call during SSR (returns zeros). */
export function getEggStats(): EggStats {
  if (typeof window === "undefined") {
    return { count: 0, total: EGGS.length, firstIso: null, latestIso: null, daysCollecting: null };
  }
  const found = getFound();
  const dates = Object.values(found).filter(Boolean) as string[];
  if (dates.length === 0) {
    return { count: 0, total: EGGS.length, firstIso: null, latestIso: null, daysCollecting: null };
  }
  const stamps = dates.map((d) => new Date(d).getTime()).filter((t) => !Number.isNaN(t));
  const minTs = Math.min(...stamps);
  const maxTs = Math.max(...stamps);
  const diffDays = Math.round((maxTs - minTs) / (1000 * 60 * 60 * 24));
  return {
    count: dates.length,
    total: EGGS.length,
    firstIso: new Date(minTs).toISOString(),
    latestIso: new Date(maxTs).toISOString(),
    daysCollecting: dates.length > 1 ? Math.max(1, diffDays) : null,
  };
}
