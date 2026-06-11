import { test, expect } from "@playwright/test";

test("/videos shows the embed grid or its fail-soft empty state", async ({
  page,
}) => {
  await page.goto("/videos");
  const iframes = page.locator("main iframe");
  const emptyState = page.getByText(/No scored videos yet/);
  // Either the db has scored videos (embeds render in the fixed-aspect grid)
  // or the page degrades to its empty-state copy — both are valid states.
  await expect(iframes.first().or(emptyState)).toBeVisible({ timeout: 15_000 });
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
