import { test, expect } from "@playwright/test";

// User auth + comments are DORMANT until the owner sets
// NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY (+ CLERK_SECRET_KEY) — see
// lib/authConfig.ts. CI and local runs have the env unset, so this spec pins
// the cardinal rule: with no Clerk/Upstash env the site must behave exactly
// as it did before the feature existed — no sign-in UI, no comments section,
// and the API degrades to JSON envelopes, never a 500.

test("home renders with no sign-in button and zero console errors (env unset)", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("console", (msg) => {
    // Failed external image fetches are network weather, not site bugs.
    if (msg.type() === "error" && !/Failed to load resource/i.test(msg.text())) {
      errors.push(msg.text());
    }
  });
  page.on("pageerror", (err) => errors.push(String(err)));

  await page.goto("/");
  await expect(page.locator("article.sticker-card").first()).toBeVisible();
  await page.waitForLoadState("networkidle");

  // No sign-in affordance anywhere — the AuthChip renders null when dormant.
  expect(await page.getByRole("button", { name: /sign in/i }).count()).toBe(0);
  expect(await page.getByText(/sign in/i).count()).toBe(0);

  expect(errors).toEqual([]);
});

test("breed detail page renders with no comments section in the DOM", async ({ page }) => {
  await page.goto("/breeds/abyssinian");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/Abyssinian/i);

  // The <Comments> island returns null when dormant — nothing in the DOM.
  expect(await page.getByTestId("comments").count()).toBe(0);
  expect(await page.getByRole("button", { name: /sign in to comment/i }).count()).toBe(0);
});

test("GET /api/comments without env returns JSON with a kind field, never 500", async ({
  request,
}) => {
  const res = await request.get("/api/comments?key=breed:x");
  expect(res.status()).toBe(200);
  const json = (await res.json()) as { kind: string };
  expect(typeof json.kind).toBe("string");
  // Dormant today this is "not_configured"; with auth enabled it may be "ok".
  expect(["not_configured", "ok"]).toContain(json.kind);
});

test("POST /api/comments without env returns 401 or not_configured, never 500", async ({
  request,
}) => {
  const res = await request.post("/api/comments", {
    data: { key: "breed:x", text: "hello" },
  });
  expect(res.status()).toBeLessThan(500);
  const json = (await res.json()) as { kind: string };
  if (res.status() === 401) {
    expect(json.kind).toBe("auth_required");
  } else {
    expect(res.status()).toBe(200);
    expect(json.kind).toBe("not_configured");
  }
});
