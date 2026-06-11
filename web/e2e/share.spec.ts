import { test, expect } from "@playwright/test";

// The share menu is content-agnostic: it exists on static surfaces (breed
// detail hero, /news h1) regardless of what the daily db regeneration holds.

test("share menu opens on a breed detail page with well-formed intents", async ({
  page,
}) => {
  // Navigate via the index so the test never hardcodes a breed slug.
  await page.goto("/breeds");
  const href = await page.locator('a[href^="/breeds/"]').first().getAttribute("href");
  expect(href).toBeTruthy();
  await page.goto(href!);

  await page.getByRole("button", { name: /share/i }).first().click();
  const menu = page.getByRole("menu");
  await expect(menu).toBeVisible();

  // X intent: right endpoint + an encoded absolute url.
  const xHref = await menu.locator('a[href*="x.com/intent"]').getAttribute("href");
  expect(xHref).toContain("x.com/intent/post");
  expect(xHref).toMatch(/url=https?%3A%2F%2F/); // encodeURIComponent'd absolute url

  // Reddit + WhatsApp intents are well-formed.
  const redditHref = await menu
    .locator('a[href^="https://www.reddit.com/submit"]')
    .getAttribute("href");
  expect(redditHref).toMatch(/url=http/);
  expect(redditHref).toMatch(/title=/);

  const waHref = await menu.locator('a[href^="https://wa.me/"]').getAttribute("href");
  expect(waHref).toMatch(/^https:\/\/wa\.me\/\?text=/);

  // Own-site share targets carry the share UTM tag.
  expect(xHref).toContain("utm_source%3Dnekoclub");
});

test("share menu opens on /news and Escape closes it", async ({ page }) => {
  await page.goto("/news");

  const button = page.getByRole("button", { name: /share/i }).first();
  await button.click();
  const menu = page.getByRole("menu");
  await expect(menu).toBeVisible();

  // Platform links open in a new tab with the right rel.
  const firstIntent = menu.locator('a[target="_blank"]').first();
  await expect(firstIntent).toHaveAttribute("rel", /noopener/);

  await page.keyboard.press("Escape");
  await expect(menu).not.toBeVisible();
});
