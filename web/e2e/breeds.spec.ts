import { test, expect } from "@playwright/test";

test("breeds page renders ≥50 breed links", async ({ page }) => {
  await page.goto("/breeds");
  await expect(page.locator("h1")).toBeVisible();

  const links = page.locator('a[href^="/breeds/"]');
  const count = await links.count();
  expect(count).toBeGreaterThanOrEqual(50);
});

test("breeds page has valid ItemList JSON-LD", async ({ page }) => {
  await page.goto("/breeds");
  const jsonLdEl = page.locator('script[type="application/ld+json"]').first();
  await expect(jsonLdEl).toBeAttached();
  const raw = await jsonLdEl.textContent();
  expect(() => JSON.parse(raw!)).not.toThrow();
  const ld = JSON.parse(raw!);
  expect(ld["@type"]).toBe("ItemList");
  expect(Array.isArray(ld.itemListElement)).toBe(true);
  expect(ld.itemListElement.length).toBeGreaterThanOrEqual(50);
});

test("breed detail page renders h1 + breadcrumb + JSON-LD", async ({ page }) => {
  // Navigate to the first breed link on the breeds index
  await page.goto("/breeds");
  const firstLink = page.locator('a[href^="/breeds/"]').first();
  const href = await firstLink.getAttribute("href");
  expect(href).toBeTruthy();

  await page.goto(href!);
  await expect(page.locator("h1")).toBeVisible();

  // Breadcrumb "← All breeds" link
  await expect(page.locator('a[href="/breeds"]')).toBeVisible();

  // JSON-LD
  const jsonLdEl = page.locator('script[type="application/ld+json"]').first();
  await expect(jsonLdEl).toBeAttached();
  const raw = await jsonLdEl.textContent();
  expect(() => JSON.parse(raw!)).not.toThrow();
  const ld = JSON.parse(raw!);
  expect(ld["@type"]).toBe("BreadcrumbList");
});

test("breed detail page shows trait bars", async ({ page }) => {
  await page.goto("/breeds/siamese");
  await expect(page.locator("h1")).toBeVisible();
  // Trait bars section
  await expect(page.getByText("Trait ratings")).toBeVisible();
  // Quick facts
  await expect(page.getByText("Quick facts")).toBeVisible();
  // Temperament chips
  await expect(page.getByText("Temperament")).toBeVisible();
});

test("individual breed pages exist for abyssinian and maine-coon", async ({ page }) => {
  for (const slug of ["abyssinian", "maine-coon", "siamese", "ragdoll"]) {
    await page.goto(`/breeds/${slug}`);
    await expect(page.locator("h1")).toBeVisible();
  }
});

test("unknown breed slug returns 404", async ({ page }) => {
  const response = await page.goto("/breeds/not-a-real-breed-xyz");
  // Next.js serves a 404 for notFound()
  expect(response?.status()).toBe(404);
});
