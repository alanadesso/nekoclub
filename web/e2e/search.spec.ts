import { test, expect } from "@playwright/test";

test("Ctrl+K opens search modal, type ragdoll, Enter navigates to breeds", async ({ page }) => {
  await page.goto("/");

  // Wait for the desktop nav Search button — confirms NavMenu is hydrated and
  // SearchModal event listener is registered.
  const searchBtn = page.getByRole("button", { name: /search/i }).first();
  await searchBtn.waitFor({ state: "visible", timeout: 10_000 });

  // Ctrl+K opens the search dialog.
  await page.keyboard.press("Control+k");

  const dialog = page.getByRole("dialog", { name: /search/i });
  await expect(dialog).toBeVisible({ timeout: 5_000 });

  // Type a breed query.
  await dialog.getByRole("searchbox").fill("ragdoll");

  // Wait for results to appear (index is fetched on first open).
  const firstResult = dialog.locator("a").first();
  await expect(firstResult).toBeVisible({ timeout: 8_000 });

  // Press Enter to navigate to the first result.
  await page.keyboard.press("Enter");

  // Should navigate to a breeds-related page/anchor.
  await expect(page).toHaveURL(/\/breeds/, { timeout: 8_000 });
});

test("search modal opens from the search button in the nav", async ({ page }) => {
  await page.goto("/");

  // Click the Search button in the desktop nav.
  await page.getByRole("button", { name: /search/i }).first().click();

  const dialog = page.getByRole("dialog", { name: /search/i });
  await expect(dialog).toBeVisible();

  // Escape closes it.
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});
