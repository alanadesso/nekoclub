import { test, expect } from "@playwright/test";

test("about page renders h1 and AboutPage JSON-LD", async ({ page }) => {
  await page.goto("/about");

  // Page must have an h1
  const h1 = page.locator("h1");
  await expect(h1).toBeVisible();
  await expect(h1).not.toBeEmpty();

  // JSON-LD must exist and parse cleanly with @type = AboutPage
  const scripts = page.locator('script[type="application/ld+json"]');
  const count = await scripts.count();
  expect(count).toBeGreaterThanOrEqual(1);

  let foundAboutPage = false;
  for (let i = 0; i < count; i++) {
    const text = await scripts.nth(i).textContent();
    if (!text) continue;
    const parsed = JSON.parse(text); // throws → test fails on invalid JSON
    const types: string[] = [];
    const collect = (node: unknown) => {
      if (Array.isArray(node)) return node.forEach(collect);
      if (node && typeof node === "object") {
        const t = (node as Record<string, unknown>)["@type"];
        if (typeof t === "string") types.push(t);
        Object.values(node).forEach(collect);
      }
    };
    collect(parsed);
    if (types.includes("AboutPage")) {
      foundAboutPage = true;
      break;
    }
  }
  expect(foundAboutPage, "Expected a JSON-LD block with @type: AboutPage").toBe(true);
});
