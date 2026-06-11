import { test, expect } from "@playwright/test";

async function jsonLdTypes(page: import("@playwright/test").Page) {
  const raw = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  expect(raw.length).toBeGreaterThanOrEqual(1);
  const types: string[] = [];
  for (const text of raw) {
    const parsed = JSON.parse(text); // throws -> test fails on invalid JSON-LD
    const collect = (node: unknown) => {
      if (Array.isArray(node)) return node.forEach(collect);
      if (node && typeof node === "object") {
        const t = (node as Record<string, unknown>)["@type"];
        if (typeof t === "string") types.push(t);
        Object.values(node).forEach(collect);
      }
    };
    collect(parsed);
  }
  return types;
}

test("structured data parses and carries the right types", async ({ page }) => {
  await page.goto("/");
  const rootTypes = await jsonLdTypes(page);
  expect(rootTypes).toContain("WebSite");
  expect(rootTypes).toContain("Organization");

  await page.goto("/gear");
  expect(await jsonLdTypes(page)).toContain("ItemList");

  await page.goto("/can-cats-eat");
  expect(await jsonLdTypes(page)).toContain("FAQPage");
});

test("sitemap lists /breeds; robots resolves; /litterbox is noindexed", async ({
  page,
  request,
}) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain("/breeds");

  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Sitemap:");

  // /litterbox opts out of indexing via page metadata (meta robots),
  // intentionally not via robots.txt.
  await page.goto("/litterbox");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
});
