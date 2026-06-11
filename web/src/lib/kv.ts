// Server-only Upstash Redis REST helpers — raw fetch, no SDK (house rule:
// no new dependencies). Used by /api/boop for global reaction counts and
// /api/comments for per-page comment lists.
//
// Fail-soft everywhere: every call is try/catch'd with a 3s timeout and
// returns null on ANY failure (missing env, network, non-2xx, bad shape).
// These helpers never throw — a dead Redis must never break the site.

export function kvConfigured(): boolean {
  return Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
}

/** GET {url}/{path} with the bearer token; returns the Upstash `result` or null. */
async function kvGet(path: string): Promise<unknown> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  try {
    const res = await fetch(`${url.replace(/\/+$/, "")}/${path}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { result?: unknown; error?: unknown };
    if (!json || typeof json !== "object" || json.error) return null;
    return json.result ?? null;
  } catch {
    return null;
  }
}

/** INCRBY key n → the new value, or null on any failure. */
export async function kvIncrBy(key: string, n: number): Promise<number | null> {
  const result = await kvGet(`incrby/${encodeURIComponent(key)}/${n}`);
  return typeof result === "number" && Number.isFinite(result) ? result : null;
}

/**
 * MGET keys → values as numbers (missing key → null entry), or null when the
 * whole call failed. Upstash returns counters as strings; we coerce.
 */
export async function kvMGet(keys: string[]): Promise<(number | null)[] | null> {
  if (keys.length === 0) return [];
  const result = await kvGet(`mget/${keys.map((k) => encodeURIComponent(k)).join("/")}`);
  if (!Array.isArray(result)) return null;
  return result.map((v) => {
    if (v === null || v === undefined) return null;
    const num = typeof v === "number" ? v : Number(v);
    return Number.isFinite(num) ? num : null;
  });
}

/**
 * LPUSH key value, then best-effort LTRIM to the newest `maxLen` entries.
 * Returns the new list length, or null on any failure.
 */
export async function kvPush(key: string, value: string, maxLen: number): Promise<number | null> {
  const result = await kvGet(`lpush/${encodeURIComponent(key)}/${encodeURIComponent(value)}`);
  if (typeof result !== "number" || !Number.isFinite(result)) return null;
  // Trim is best-effort: a failed trim only delays capping, never breaks reads.
  await kvGet(`ltrim/${encodeURIComponent(key)}/0/${Math.max(0, maxLen - 1)}`);
  return result;
}

/**
 * LRANGE key start stop → string entries (non-strings dropped), or null when
 * the whole call failed.
 */
export async function kvRange(key: string, start: number, stop: number): Promise<string[] | null> {
  const result = await kvGet(`lrange/${encodeURIComponent(key)}/${start}/${stop}`);
  if (!Array.isArray(result)) return null;
  return result.filter((v): v is string => typeof v === "string");
}
