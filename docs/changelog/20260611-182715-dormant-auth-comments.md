# 20260611-182715 — Dormant env-gated Clerk auth + comments (feat/user-interaction)

- **Branch:** feat/user-interaction
- **Since commit:** 4afe3e4 feat(boops): anonymous global reaction counts
- **Generated:** 20260611-182715 UTC by /documentation-md-writer

## What changed

Owner-directed: build real user interaction (sign-in + comments) now, on a branch,
**dormant by default** — launch doesn't need it, but it's ready when traffic justifies
it. The cardinal rule, verified by tests: with no Clerk/Upstash env vars set, the site
is behaviorally identical to main (no provider, no UI, no middleware effects).

- **`lib/authConfig.ts`** (new): `authEnabled` flag from `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`.
- **`layout.tsx`**: tree wrapped in `ClerkProvider` only when enabled; `AuthChip` in the
  header (renders null when dormant).
- **`src/proxy.ts`** (new — Next 16's successor to `middleware.ts`, builds warning-free):
  `clerkMiddleware()` when enabled, pass-through when dormant; no route is protected —
  auth only identifies commenters, all content stays public.
- **`components/AuthChip.tsx`** (new): sticker-chip `SignInButton mode="modal"` /
  `UserButton` via Clerk v7's `<Show when="signed-in|signed-out">` (v7 removed
  `SignedIn`/`SignedOut`).
- **Comments**: `components/Comments.tsx` (null when dormant; fail-soft fetch; sign-in
  prompt for signed-out; optimistic post) mounted on `/breeds/[slug]`
  (`breed:<slug>` key) and `/japan`. `api/comments/route.ts`: GET last-50 per key
  (30/60s/IP; `not_configured` 200 when dormant), POST auth-required (401 otherwise;
  1–500 chars, `<`/`>` stripped, 5/60s per user; author = first name → username →
  "cat person"); Redis list `comments:<key>` LTRIM 200 via new `kvPush`/`kvRange`
  in `lib/kv.ts`. Clerk server SDK lazily imported after the env gate so the dormant
  path never evaluates it.
- **Deps**: `@clerk/nextjs` 7.5.0 (the only new dependency, branch-only).
- **Tests**: new `e2e/auth-dormant.spec.ts` (no sign-in UI, no comments DOM, API
  not_configured/401 shapes, zero console errors). Full suite on the branch:
  **57 passed** (53 from main + 4 dormancy).

## Activation (owner, when wanted — also in docs/owner-actions.md)

Create a Clerk app (free tier) → set `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` +
`CLERK_SECRET_KEY` (root `.env` locally, Vercel env in prod) → comments also need the
Upstash vars from the boops feature. Until then: zero behavior change.

## Files touched

```
web/src/lib/authConfig.ts            | new
web/src/proxy.ts                     | new
web/src/components/{AuthChip,Comments}.tsx | new
web/src/app/api/comments/route.ts    | new
web/e2e/auth-dormant.spec.ts         | new
web/src/lib/kv.ts                    | +kvPush/kvRange
web/src/app/layout.tsx, breeds/[slug]/page.tsx, japan/page.tsx
web/package.json, web/pnpm-lock.yaml | @clerk/nextjs
.env.example                         | optional Clerk block
```

## Docs updated

- `CLAUDE.md`/`README.md` were already updated on main (scope note pointing at this
  branch; owner-actions Clerk step). No further doc edits needed here.
