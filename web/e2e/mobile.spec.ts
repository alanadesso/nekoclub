import { test, expect } from "@playwright/test";

// Runs only in the "mobile" project (iPhone 12 viewport, touch enabled).
// All assertions are content-agnostic — shapes and geometry, never titles.

async function noHorizontalOverflow(page: import("@playwright/test").Page) {
  const { scrollWidth, innerWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  // 1px tolerance for subpixel rounding.
  expect(scrollWidth, "page must not scroll horizontally").toBeLessThanOrEqual(
    innerWidth + 1,
  );
}

test("home has no horizontal overflow @mobile", async ({ page }) => {
  // domcontentloaded: don't wait for dozens of external feed images — the
  // layout (what we're measuring) is settled once cards are in the DOM.
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("article.sticker-card").first()).toBeVisible();
  await noHorizontalOverflow(page);
});

test("hamburger menu opens and navigates to breeds @mobile", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /open menu/i }).click();
  const sheet = page.locator('[aria-label="Navigation menu"]');
  await sheet.getByRole("button", { name: /guides/i }).click();
  await sheet.locator('a[href="/breeds"]').first().click();
  await expect(page).toHaveURL(/\/breeds$/);
  await noHorizontalOverflow(page);
});

test("search opens via the header button and navigates @mobile", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /search/i }).first().click();
  const input = page.locator('input[type="search"], input[type="text"]').first();
  await input.fill("ragdoll");
  const result = page.getByRole("link", { name: /ragdoll/i }).first();
  await result.click();
  await expect(page).toHaveURL(/\/breeds/);
});

test("catdle board and on-screen keyboard fit the viewport @mobile", async ({ page }) => {
  await page.goto("/catdle");
  await noHorizontalOverflow(page);

  // Play a guess by tapping the on-screen keys — proves tap targets work.
  for (const k of ["T", "A", "B", "B", "Y"]) {
    await page.getByRole("button", { name: k, exact: true }).click();
  }
  await page.getByRole("button", { name: "ENTER", exact: true }).click();
  const firstRow = page.locator("div.grid.grid-cols-5").first();
  const marked = firstRow.locator(
    '[class*="bg-success"], [class*="bg-warning"], [class*="bg-foreground/55"]',
  );
  await expect(marked).toHaveCount(5);
});

test("archive renders without overflow @mobile", async ({ page }) => {
  await page.goto("/archive", { waitUntil: "domcontentloaded" });
  await expect(page.locator("main").first()).toBeVisible();
  await noHorizontalOverflow(page);
});

test("kitten growth table scrolls inside its container, not the page @mobile", async ({
  page,
}) => {
  await page.goto("/tools/kitten-growth");
  // Open the details element that wraps the table.
  await page.locator("summary", { hasText: /growth table/i }).click();
  await expect(page.locator("table")).toBeVisible();
  await noHorizontalOverflow(page);
});
