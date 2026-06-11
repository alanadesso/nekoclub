// Dormant-auth master switch. The entire sign-in + comments feature hangs off
// this one flag: it stays false (and the site behaves exactly as if the
// feature didn't exist — no ClerkProvider, no UI, no middleware effects)
// until the owner creates a Clerk app and sets
// NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY + CLERK_SECRET_KEY (see
// docs/owner-actions.md). NEXT_PUBLIC_ so the flag inlines into client
// bundles at build time too.
export const authEnabled = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
