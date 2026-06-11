// /api/comments — DORMANT, env-gated per-page comments. Pattern cloned from
// /api/boop: per-IP/per-user in-memory throttles, missing env →
// {kind:"not_configured"} with HTTP 200 (never a 500), kv failure →
// {kind:"error"} with 200. Storage is an Upstash Redis list per page key
// ("comments:<key>", newest first, capped at 200 entries).
//
// Two gates, both off by default:
//   - Clerk (NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) — identifies commenters.
//     POST without it (or without a session) → 401 {kind:"auth_required"}.
//   - Upstash (UPSTASH_REDIS_REST_URL/TOKEN) — stores comments.
//     Without it → {kind:"not_configured"} (200), client hides the feature.
//
// The server prefixes every key with "comments:" itself, so clients can never
// address arbitrary Redis keys. @clerk/nextjs/server is imported lazily inside
// POST *after* the authEnabled check so the dormant path never evaluates Clerk.

import { NextResponse } from "next/server";
import { z } from "zod";
import { authEnabled } from "@/lib/authConfig";
import { kvConfigured, kvPush, kvRange } from "@/lib/kv";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const KEY_RE = /^[a-zA-Z0-9_.:-]{1,120}$/;
const PREFIX = "comments:";
const MAX_STORED = 200; // LTRIM cap per page
const PAGE_SIZE = 50; // newest N returned by GET
const MAX_TEXT = 500;

export type Comment = { id: string; author: string; text: string; ts: number };

// Best-effort throttles (in-memory + serverless = not perfect, but it bounds
// Redis spend if someone hammers the endpoint).
const WINDOW_MS = 60_000;
const GET_LIMIT = 30; // per IP
const POST_LIMIT = 5; // per Clerk userId
const getHits = new Map<string, number[]>();
const postHits = new Map<string, number[]>();
function throttled(hits: Map<string, number[]>, who: string, limit: number): boolean {
  const now = Date.now();
  const recent = (hits.get(who) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= limit) {
    hits.set(who, recent);
    return true;
  }
  recent.push(now);
  hits.set(who, recent);
  return false;
}

function clientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

/** Parse one stored list entry; malformed rows are dropped, never thrown. */
function parseComment(raw: string): Comment | null {
  try {
    const v = JSON.parse(raw) as Partial<Comment> | null;
    if (
      v &&
      typeof v === "object" &&
      typeof v.id === "string" &&
      typeof v.author === "string" &&
      typeof v.text === "string" &&
      typeof v.ts === "number"
    ) {
      return { id: v.id, author: v.author, text: v.text, ts: v.ts };
    }
  } catch {
    // fall through
  }
  return null;
}

export async function GET(req: Request): Promise<NextResponse> {
  const key = new URL(req.url).searchParams.get("key") ?? "";
  if (!KEY_RE.test(key)) {
    return NextResponse.json(
      { kind: "error", message: "Pass ?key= using letters, digits and _.:- (max 120 chars)." },
      { status: 400 },
    );
  }

  if (throttled(getHits, clientIp(req), GET_LIMIT)) {
    return NextResponse.json(
      { kind: "error", message: "Too many lookups — give the kitties a moment." },
      { status: 429 },
    );
  }

  // The whole feature is auth-era: without Clerk OR without Upstash it is
  // dormant and the client hides the comments UI entirely.
  if (!authEnabled || !kvConfigured()) {
    return NextResponse.json({ kind: "not_configured" }, { status: 200 });
  }

  const rows = await kvRange(PREFIX + key, 0, PAGE_SIZE - 1);
  if (rows === null) {
    // kv unreachable — non-fatal, client hides the section.
    return NextResponse.json({ kind: "error" }, { status: 200 });
  }

  const comments = rows.map(parseComment).filter((c): c is Comment => c !== null);
  return NextResponse.json({ kind: "ok", comments }, { status: 200 });
}

const PostBody = z.object({
  key: z.string().regex(KEY_RE),
  text: z.string(),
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
      { kind: "error", message: "Send {key, text}: key uses letters, digits and _.:- (max 120 chars)." },
      { status: 400 },
    );
  }

  // Commenting requires a signed-in Clerk user. Dormant (no Clerk env) → 401,
  // and Clerk itself is only imported/evaluated past this gate.
  if (!authEnabled) {
    return NextResponse.json({ kind: "auth_required" }, { status: 401 });
  }

  let userId: string | null = null;
  let author = "cat person";
  try {
    const { auth, currentUser } = await import("@clerk/nextjs/server");
    const session = await auth();
    userId = session.userId;
    if (userId) {
      // Best-effort display name; any Clerk hiccup keeps the fallback.
      const user = await currentUser().catch(() => null);
      author = user?.firstName?.trim() || user?.username?.trim() || "cat person";
    }
  } catch {
    userId = null;
  }
  if (!userId) {
    return NextResponse.json({ kind: "auth_required" }, { status: 401 });
  }

  const text = parsed.data.text.trim().replace(/[<>]/g, "");
  if (text.length < 1 || text.length > MAX_TEXT) {
    return NextResponse.json(
      { kind: "error", message: `Comment must be 1–${MAX_TEXT} characters.` },
      { status: 400 },
    );
  }

  if (throttled(postHits, userId, POST_LIMIT)) {
    return NextResponse.json(
      { kind: "error", message: "Too many comments — give the kitties a moment." },
      { status: 429 },
    );
  }

  if (!kvConfigured()) {
    return NextResponse.json({ kind: "not_configured" }, { status: 200 });
  }

  const comment: Comment = {
    id: crypto.randomUUID(),
    author,
    text,
    ts: Date.now(),
  };

  const pushed = await kvPush(PREFIX + parsed.data.key, JSON.stringify(comment), MAX_STORED);
  if (pushed === null) {
    return NextResponse.json({ kind: "error" }, { status: 200 });
  }
  return NextResponse.json({ kind: "ok", comment }, { status: 200 });
}
