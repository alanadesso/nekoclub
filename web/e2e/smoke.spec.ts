import { test, expect } from "@playwright/test";

// The committed web/data/nekoclub.db is the fixture — assertions stay
// content-agnostic (counts and shapes, never exact titles) because the
// agents regenerate the db daily.

test("home renders the photo wall with at least one card, credits link out", async ({
  page,
}) => {
  await page.goto("/");
  const cards = page.locator("article.sticker-card");
  await expect(cards.first()).toBeVisible();
  expect(await cards.count()).toBeGreaterThanOrEqual(1);

  // Cards that carry an author show a "by … ↗" credit link to the source.
  const credits = page.locator('article.sticker-card a', { hasText: /^by .+ ↗$/ });
  const creditCount = await credits.count();
  for (let i = 0; i < creditCount; i++) {
    await expect(credits.nth(i)).toHaveAttribute("href", /^https?:\/\//);
    await expect(credits.nth(i)).toHaveAttribute("rel", /nofollow/);
  }
});

test("home emits no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (msg) => {
    // Failed external image fetches (TheCatAPI, Reddit thumbnails…) are
    // network weather, not site bugs — the cards fail soft by design.
    if (msg.type() === "error" && !/Failed to load resource/i.test(msg.text())) {
      errors.push(msg.text());
    }
  });
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  expect(errors).toEqual([]);
});
