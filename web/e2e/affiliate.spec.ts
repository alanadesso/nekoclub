import { test, expect } from "@playwright/test";

test("every product link on /gear is rel sponsored+nofollow", async ({
  page,
}) => {
  await page.goto("/gear");
  const productLinks = page.getByRole("link", { name: /View product/ });
  const count = await productLinks.count();
  expect(count).toBeGreaterThanOrEqual(1);
  for (let i = 0; i < count; i++) {
    const rel = (await productLinks.nth(i).getAttribute("rel")) ?? "";
    expect(rel).toContain("sponsored");
    expect(rel).toContain("nofollow");
  }
});

test("brand links on /brands carry compliant rel attributes", async ({
  page,
}) => {
  await page.goto("/brands");
  const brandLinks = page.getByRole("link", { name: /Visit .+ →/ });
  const count = await brandLinks.count();
  expect(count).toBeGreaterThanOrEqual(1);
  for (let i = 0; i < count; i++) {
    const rel = (await brandLinks.nth(i).getAttribute("rel")) ?? "";
    // Affiliate links must pair sponsored with nofollow; plain directory
    // links are allowed, but every outbound link needs noopener.
    expect(rel).toContain("noopener");
    if (rel.includes("sponsored")) expect(rel).toContain("nofollow");
  }
});

test("/gear discloses, and /disclosure renders", async ({ page }) => {
  await page.goto("/gear");
  await page
    .locator('a[href="/disclosure"]')
    .first()
    .click();
  await expect(page).toHaveURL(/\/disclosure$/);
  await expect(page.locator("h1")).toBeVisible();
});
