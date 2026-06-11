// Client-side global-boop batcher — a plain module singleton shared by every
// BoopButton island (same pattern as sfx.ts / eggs.ts: no React context).
//
// Reads: getGlobalCount() registers a key and debounces 200ms so a wall of
// cards issues ONE GET /api/boop?keys=… for all of them. Writes: queueBoop()
// is optimistic — increments accumulate per key and flush at most every 2s,
// one POST per key.
//
// Fail-soft: a `not_configured` reply or a fetch error resolves null and
// disables the module for the session (no retry storm) — buttons silently
// fall back to browser-local counts. SSR-safe: no top-level window access;
// everything runs from effects/handlers.

const KEY_RE = /^[a-zA-Z0-9_.:-]{1,120}$/;
const GET_DEBOUNCE_MS = 200;
const GET_CHUNK = 50; // server caps keys per request
const POST_INTERVAL_MS = 2_000;

let disabled = false;

type Resolver = (n: number | null) => void;
const getQueue = new Map<string, Resolver[]>();
let getTimer: ReturnType<typeof setTimeout> | null = null;

/**
 * Resolve the global count for `key` (null = unavailable; caller keeps the
 * browser-local behaviour). Batched: one network request per debounce window.
 */
export function getGlobalCount(key: string): Promise<number | null> {
  if (disabled || !KEY_RE.test(key)) return Promise.resolve(null);
  return new Promise((resolve) => {
    const list = getQueue.get(key);
    if (list) list.push(resolve);
    else getQueue.set(key, [resolve]);
    if (getTimer === null) getTimer = setTimeout(flushGets, GET_DEBOUNCE_MS);
  });
}

async function flushGets(): Promise<void> {
  getTimer = null;
  const batch = new Map(getQueue);
  getQueue.clear();
  if (batch.size === 0) return;

  const settle = (counts: Record<string, number> | null) => {
    for (const [key, resolvers] of batch) {
      const value = counts && typeof counts[key] === "number" ? counts[key] : counts ? 0 : null;
      for (const resolve of resolvers) resolve(value);
    }
  };

  if (disabled) {
    settle(null);
    return;
  }

  const keys = [...batch.keys()];
  const counts: Record<string, number> = {};
  try {
    for (let i = 0; i < keys.length; i += GET_CHUNK) {
      const chunk = keys.slice(i, i + GET_CHUNK);
      const res = await fetch(`/api/boop?keys=${encodeURIComponent(chunk.join(","))}`);
      const json = (await res.json()) as {
        kind?: string;
        counts?: Record<string, number>;
      } | null;
      if (json?.kind === "not_configured") {
        disabled = true;
        settle(null);
        return;
      }
      if (json?.kind !== "ok" || !json.counts) {
        // transient server/kv hiccup — fall back this time, but keep trying later
        settle(null);
        return;
      }
      Object.assign(counts, json.counts);
    }
  } catch {
    disabled = true; // network is off or blocked — don't storm
    settle(null);
    return;
  }
  settle(counts);
}

const pendingBoops = new Map<string, number>();
let postTimer: ReturnType<typeof setTimeout> | null = null;
let lastPostFlush = 0;

/** Optimistically queue one boop for `key`; flushed in batches every ~2s. */
export function queueBoop(key: string): void {
  if (disabled || !KEY_RE.test(key)) return;
  pendingBoops.set(key, (pendingBoops.get(key) ?? 0) + 1);
  if (postTimer === null) {
    const wait = Math.max(0, POST_INTERVAL_MS - (Date.now() - lastPostFlush));
    postTimer = setTimeout(flushBoops, wait);
  }
}

async function flushBoops(): Promise<void> {
  postTimer = null;
  lastPostFlush = Date.now();
  if (disabled) {
    pendingBoops.clear();
    return;
  }
  const batch = new Map(pendingBoops);
  pendingBoops.clear();
  for (const [key, n] of batch) {
    try {
      const res = await fetch("/api/boop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, n: Math.min(20, n) }),
      });
      const json = (await res.json()) as { kind?: string } | null;
      if (json?.kind === "not_configured") {
        disabled = true;
        pendingBoops.clear();
        return;
      }
    } catch {
      disabled = true;
      pendingBoops.clear();
      return;
    }
  }
  // boops queued while we were flushing get their own window
  if (pendingBoops.size > 0 && postTimer === null) {
    postTimer = setTimeout(flushBoops, POST_INTERVAL_MS);
  }
}
