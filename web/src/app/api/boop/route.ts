// /api/boop — env-gated global reaction counts ("boops"), backed by Upstash
// Redis REST (web/src/lib/kv.ts). Pattern cloned from /api/food-check:
// per-IP in-memory throttle, missing env → {kind:"not_configured"} with
// HTTP 200 (never a 500), kv failure → {kind:"error"} with 200 — the client
// falls back to browser-local counts either way.
//
// The server prefixes every key with "boop:" itself, so clients can never
// address arbitrary Redis keys.

import { NextResponse } from "next/server";
import { z } from "zod";
import { kvConfigured, kvIncrBy, kvMGet } from "@/lib/kv";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const KEY_RE = /^[a-zA-Z0-9_.:-]{1,120}$/;
const MAX_KEYS = 50;
const PREFIX = "boop:";

// Best-effort per-IP throttles (in-memory + serverless = not perfect, but it
// bounds Redis spend if someone hammers the endpoint).
const WINDOW_MS = 60_000;
const GET_LIMIT = 20;
const POST_LIMIT = 30;
const getHits = new Map<string, number[]>();
const postHits = new Map<string, number[]>();
function throttled(hits: Map<string, number[]>, ip: string, limit: number): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= limit) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function clientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

// Per-instance 30s read cache keyed by the sorted keys-string: many visitors
// looking at the same feed share one MGET. Best-effort; bounded.
const CACHE_TTL_MS = 30_000;
const CACHE_MAX = 500;
const readCache = new Map<string, { at: number; counts: Record<string, number> }>();
function cacheGet(key: string): Record<string, number> | null {
  const hit = readCache.get(key);
  if (!hit) return null;
  if (Date.now() - hit.at > CACHE_TTL_MS) {
    readCache.delete(key);
    return null;
  }
  return hit.counts;
}
function cacheSet(key: string, counts: Record<string, number>): void {
  readCache.set(key, { at: Date.now(), counts });
  if (readCache.size > CACHE_MAX) {
    const oldest = readCache.keys().next().value;
    if (oldest !== undefined) readCache.delete(oldest);
  }
}

export async function GET(req: Request): Promise<NextResponse> {
  const keysParam = new URL(req.url).searchParams.get("keys") ?? "";
  const keys = keysParam
    .split(",")
    .map((k) => k.trim())
    .filter((k) => k.length > 0);

  if (keys.length === 0 || keys.length > MAX_KEYS || keys.some((k) => !KEY_RE.test(k))) {
    return NextResponse.json(
      {
        kind: "error",
        message: `Pass 1–${MAX_KEYS} comma-separated keys (letters, digits, _.:- only, max 120 chars each).`,
      },
      { status: 400 },
    );
  }

  if (throttled(getHits, clientIp(req), GET_LIMIT)) {
    return NextResponse.json(
      { kind: "error", message: "Too many lookups — give the kitties a moment." },
      { status: 429 },
    );
  }

  if (!kvConfigured()) {
    return NextResponse.json({ kind: "not_configured" }, { status: 200 });
  }

  const cacheKey = [...keys].sort().join(",");
  const cached = cacheGet(cacheKey);
  if (cached) {
    return NextResponse.json({ kind: "ok", counts: cached }, { status: 200 });
  }

  const values = await kvMGet(keys.map((k) => PREFIX + k));
  if (values === null) {
    // kv unreachable — non-fatal, client falls back to local counts.
    return NextResponse.json({ kind: "error" }, { status: 200 });
  }

  const counts: Record<string, number> = {};
  keys.forEach((k, i) => {
    counts[k] = values[i] ?? 0;
  });
  cacheSet(cacheKey, counts);
  return NextResponse.json({ kind: "ok", counts }, { status: 200 });
}

const PostBody = z.object({
  key: z.string().regex(KEY_RE),
  n: z.number().optional(),
});

export async function POST(req: Request): Promise<NextResponse> {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ kind: "error", message: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = PostBody.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { kind: "error", message: "Send {key, n}: key uses letters, digits and _.:- (max 120 chars)." },
      { status: 400 },
    );
  }

  if (throttled(postHits, clientIp(req), POST_LIMIT)) {
    return NextResponse.json(
      { kind: "error", message: "Too many boops — give the kitties a moment." },
      { status: 429 },
    );
  }

  if (!kvConfigured()) {
    return NextResponse.json({ kind: "not_configured" }, { status: 200 });
  }

  const raw = parsed.data.n;
  const n = Number.isFinite(raw) ? Math.min(20, Math.max(1, Math.floor(raw as number))) : 1;

  const count = await kvIncrBy(PREFIX + parsed.data.key, n);
  if (count === null) {
    return NextResponse.json({ kind: "error" }, { status: 200 });
  }
  return NextResponse.json({ kind: "ok", count }, { status: 200 });
}
