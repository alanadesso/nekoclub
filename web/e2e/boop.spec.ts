import { test, expect } from "@playwright/test";

// Global boop counts are env-gated (UPSTASH_REDIS_REST_URL/TOKEN). CI runs
// with the env unset, so the API answers {kind:"not_configured"} and the
// buttons must keep their browser-local behaviour, error-free. The "global"
// path is exercised by mocking /api/boop with page.route().

test("booping a card increments the visible count with no console errors (env unset)", async ({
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
  const btn = page.locator('button[aria-label="boop the cat"]').first();
  await btn.scrollIntoViewIfNeeded();
  await btn.click();
  await expect(btn).toContainText("1");
  await btn.click();
  await expect(btn).toContainText("2");

  expect(errors).toEqual([]);
});

test("GET /api/boop without Upstash env returns not_configured with status 200", async ({
  request,
}) => {
  const res = await request.get("/api/boop?keys=x");
  expect(res.status()).toBe(200);
  const json = (await res.json()) as { kind: string };
  expect(json.kind).toBe("not_configured");
});

test("GET /api/boop rejects invalid keys with 400", async ({ request }) => {
  const spaced = await request.get(`/api/boop?keys=${encodeURIComponent("has spaces")}`);
  expect(spaced.status()).toBe(400);

  const tooLong = await request.get(`/api/boop?keys=${"a".repeat(200)}`);
  expect(tooLong.status()).toBe(400);
});

test("button shows the mocked global count when the API answers", async ({ page }) => {
  await page.route("**/api/boop*", async (route) => {
    if (route.request().method() !== "GET") {
      await route.fulfill({ json: { kind: "ok", count: 43 } });
      return;
    }
    const url = new URL(route.request().url());
    const keys = (url.searchParams.get("keys") ?? "").split(",").filter(Boolean);
    const counts = Object.fromEntries(keys.map((k) => [k, 42]));
    await route.fulfill({ json: { kind: "ok", counts } });
  });

  await page.goto("/");
  const btn = page.locator('button[aria-label="boop the cat"]').first();
  await btn.scrollIntoViewIfNeeded();
  // IntersectionObserver fires → batched GET resolves → global count shows.
  await expect(btn).toContainText("42");
});
