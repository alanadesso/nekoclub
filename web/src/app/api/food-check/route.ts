// POST /api/food-check — server route for the "Ask the AI" food-safety lookup
// powering /can-cats-eat. Runs in the Node runtime so we can use the OpenAI SDK
// + Langfuse, and so process.env (loaded from the root .env via next.config.ts)
// is available.

import { NextResponse } from "next/server";
import { z } from "zod";
import { aiFoodCheck } from "@/lib/aiFoodCheck";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const Body = z.object({ food: z.string().min(1).max(60) });

// Best-effort per-IP throttle: at most 8 requests / 60s. Keeps token spend
// bounded if someone hammers the endpoint. In-memory + serverless = not perfect,
// but the AI Hub has its own quotas as the real guardrail.
const WINDOW_MS = 60_000;
const LIMIT = 8;
const hits = new Map<string, number[]>();
function throttled(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

export async function POST(req: Request): Promise<NextResponse> {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ kind: "error", message: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = Body.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { kind: "error", message: "Please type a food between 1 and 60 characters." },
      { status: 400 },
    );
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  if (throttled(ip)) {
    return NextResponse.json(
      { kind: "error", message: "Too many lookups — give the kitties a moment." },
      { status: 429 },
    );
  }

  const result = await aiFoodCheck(parsed.data.food);
  const status = result.kind === "error" ? 502 : 200;
  return NextResponse.json(result, { status });
}
