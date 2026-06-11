import { test, expect } from "@playwright/test";

test("/videos shows the embed grid or its fail-soft empty state", async ({
  page,
}) => {
  await page.goto("/videos");
  // The page always renders an h1.
  await expect(page.locator("h1")).toContainText("Cat Videos");
  // Video items with embed_html render as iframes; items that also carry a
  // thumbnail render as <img> inside a ContentCard. Either is a valid "has
  // content" signal. Fall back to the empty-state copy when the feed is empty.
  const cards = page.locator("main article.sticker-card");
  const emptyState = page.getByText(/No scored videos yet/);
  await expect(cards.first().or(emptyState)).toBeVisible({ timeout: 15_000 });
});

test("/news shows at least one card linking out to its source", async ({
  page,
}) => {
  await page.goto("/news");
  const cards = page.locator("article.sticker-card");
  await expect(cards.first()).toBeVisible();

  const sourceLink = cards.first().getByRole("link", { name: /Read more/ });
  await expect(sourceLink).toHaveAttribute("href", /^https?:\/\//);
});
