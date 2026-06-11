import { NextResponse } from "next/server";
import { buildSearchIndex } from "@/lib/searchIndex";

// Statically generated at build time — never hits a server at runtime.
export const dynamic = "force-static";

export function GET() {
  return NextResponse.json(buildSearchIndex());
}
