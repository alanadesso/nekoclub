import { test, expect } from "@playwright/test";

test("header nav navigates to /breeds", async ({ page }) => {
  await page.goto("/");
  await page.locator('header a[href="/breeds"], nav a[href="/breeds"]').first().click();
  await expect(page).toHaveURL(/\/breeds$/);
  await expect(page.locator("h1")).toContainText("Find your ideal cat");
});

test("catdle accepts a typed guess and evaluates the row", async ({ page }) => {
  await page.goto("/catdle");
  const firstRow = page.locator("div.grid.grid-cols-5").first();

  // The board listens on window keydown, attached after hydration — keep
  // pressing a letter until it lands in a tile before playing the guess.
  await expect(async () => {
    await page.keyboard.press("t");
    await expect(firstRow).toContainText("T", { timeout: 250 });
  }).toPass({ timeout: 15_000 });
  for (let i = 0; i < 5; i++) await page.keyboard.press("Backspace");

  await page.keyboard.type("tabby", { delay: 50 });
  await page.keyboard.press("Enter");

  // The submitted row's five tiles get Wordle-style mark classes.
  const markedTiles = firstRow.locator(
    '[class*="bg-success"], [class*="bg-warning"], [class*="bg-foreground/55"]',
  );
  await expect(markedTiles).toHaveCount(5);
  await expect(firstRow).toContainText("T");
});

test("/plants flags lily as toxic", async ({ page }) => {
  await page.goto("/plants");
  await page.locator('input[type="search"]').fill("lily");
  const toxicBadge = page.locator('[class*="text-danger"]', { hasText: "Toxic" });
  await expect(toxicBadge.first()).toBeVisible();
});

test("/can-cats-eat answers chocolate statically, without calling the AI route", async ({
  page,
}) => {
  const aiCalls: string[] = [];
  page.on("request", (req) => {
    if (req.url().includes("/api/food-check")) aiCalls.push(req.url());
  });

  await page.goto("/can-cats-eat");
  await page.locator('input[type="search"]').fill("chocolate");
  const verdict = page.locator('[class*="text-danger"]', { hasText: "Toxic" });
  await expect(verdict.first()).toBeVisible();
  await expect(page.getByText(/theobromine/i)).toBeVisible();

  // The AI lookup only fires on an explicit button click — never on typing.
  expect(aiCalls).toEqual([]);
});
