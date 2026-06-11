import { test, expect } from "@playwright/test";

test("archive page renders h1", async ({ page }) => {
  await page.goto("/archive");
  await expect(page.locator("h1")).toBeVisible();
  const h1Text = await page.locator("h1").textContent();
  expect(h1Text?.toLowerCase()).toContain("archive");
});

test("no iframes inside archive grid", async ({ page }) => {
  await page.goto("/archive");
  // Video items must NEVER embed live iframes — link-out only
  const gridIframes = page.locator("[data-archive-grid] iframe");
  await expect(gridIframes).toHaveCount(0);
});

test("archive shows archive-card elements or empty state", async ({ page }) => {
  await page.goto("/archive");
  // Either cards are present, or the empty-state message is shown
  const cards = page.locator('[data-testid="archive-card"]');
  const emptyState = page.locator("text=No content yet");
  const cardCount = await cards.count();
  const emptyCount = await emptyState.count();
  // One or the other must be present
  expect(cardCount + emptyCount).toBeGreaterThan(0);
});

test("video archive cards have Watch → link and no iframe", async ({ page }) => {
  await page.goto("/archive");
  // If there are video cards, they must have a Watch → link, never an iframe
  const videoCards = page.locator('[data-testid="archive-card"]:has(:text("Video"))');
  const count = await videoCards.count();
  for (let i = 0; i < count; i++) {
    const card = videoCards.nth(i);
    // No iframe inside any video card
    await expect(card.locator("iframe")).toHaveCount(0);
    // Must have a Watch → link
    await expect(card.locator('a:has-text("Watch")')).toHaveCount(1);
  }
});

test("archive pagination link works when present", async ({ page }) => {
  await page.goto("/archive");
  const nextLink = page.locator('a[href="/archive/page/2"]');
  const count = await nextLink.count();
  if (count > 0) {
    await nextLink.click();
    await expect(page).toHaveURL("/archive/page/2");
    await expect(page.locator("h1")).toBeVisible();
  }
});

test("archive page/2 links back to archive", async ({ page }) => {
  // Only test if page 2 exists
  await page.goto("/archive");
  const nextLink = page.locator('a[href="/archive/page/2"]');
  if ((await nextLink.count()) === 0) return; // skip if only 1 page

  await page.goto("/archive/page/2");
  const prevLink = page.locator('a[href="/archive"]');
  await expect(prevLink).toBeVisible();
  await prevLink.click();
  await expect(page).toHaveURL("/archive");
});
