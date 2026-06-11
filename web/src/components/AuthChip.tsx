"use client";

import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import { authEnabled } from "@/lib/authConfig";

/**
 * Header sign-in chip — DORMANT until the owner sets the Clerk env vars
 * (lib/authConfig.ts). Renders null today, so the header is pixel-identical
 * to the pre-auth site. When enabled: a sticker-chip "Sign in" button that
 * opens Clerk's modal, swapped for the avatar menu once signed in.
 *
 * Clerk v7 note: the old <SignedIn>/<SignedOut> control components were
 * replaced by <Show when="signed-in" | "signed-out">.
 */
export default function AuthChip() {
  if (!authEnabled) return null;
  return (
    <>
      <Show when="signed-out">
        <SignInButton mode="modal">
          <button
            type="button"
            data-magnetic
            className="sticker-chip sticker-chip--int shrink-0 h-9 text-foreground"
          >
            <span aria-hidden>🐾</span> Sign in
          </button>
        </SignInButton>
      </Show>
      <Show when="signed-in">
        <span className="shrink-0 inline-flex items-center" title="Your account">
          <UserButton />
        </span>
      </Show>
    </>
  );
}
