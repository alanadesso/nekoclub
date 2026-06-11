// Dormant Clerk middleware (Next 16 "proxy" file convention — the renamed
// middleware.ts). With NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY unset (the default
// everywhere today) this exports a pure pass-through — no Clerk code runs, no
// headers/cookies/redirects are added, every response is exactly what the
// route handler/page produced. When the owner enables auth (see
// docs/owner-actions.md), clerkMiddleware() takes over so `auth()` works in
// API routes and the modal sign-in flow has its session cookie plumbing.
//
// IMPORTANT: clerkMiddleware() protects NOTHING by default — we never call
// auth.protect(), so every route on the site stays public. Auth exists only
// to identify commenters.

import { NextResponse } from "next/server";
import { clerkMiddleware } from "@clerk/nextjs/server";
import { authEnabled } from "@/lib/authConfig";

const passThrough = () => NextResponse.next();

export default authEnabled ? clerkMiddleware() : passThrough;

export const config = {
  // Clerk's recommended matcher: skip Next.js internals and all static files,
  // always run for API routes.
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
