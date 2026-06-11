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
  const allLdEls = page.locator('script[type="application/ld+json"]');
  const count = await allLdEls.count();
  let itemListLd: Record<string, unknown> | null = null;
  for (let i = 0; i < count; i++) {
    const raw = await allLdEls.nth(i).textContent();
    try {
      const ld = JSON.parse(raw!);
      if (ld["@type"] === "ItemList") {
        itemListLd = ld;
        break;
      }
    } catch {
      // skip non-JSON
    }
  }
  expect(itemListLd).not.toBeNull();
  expect(Array.isArray(itemListLd!.itemListElement)).toBe(true);
  expect((itemListLd!.itemListElement as unknown[]).length).toBeGreaterThanOrEqual(50);
});

test("breed detail page renders h1 + breadcrumb + JSON-LD", async ({ page }) => {
  // Navigate to the first breed link on the breeds index
  await page.goto("/breeds");
  const firstLink = page.locator('a[href^="/breeds/"]').first();
  const href = await firstLink.getAttribute("href");
  expect(href).toBeTruthy();

  await page.goto(href!);
  await expect(page.locator("h1")).toBeVisible();

  // Breadcrumb "← All breeds" link (use text to avoid strict-mode multi-match)
  await expect(page.getByRole("link", { name: "← All breeds" })).toBeVisible();

  // JSON-LD — find the BreadcrumbList among all ld+json scripts
  const allLdEls2 = page.locator('script[type="application/ld+json"]');
  const ldCount = await allLdEls2.count();
  let breadcrumbLd: Record<string, unknown> | null = null;
  for (let i = 0; i < ldCount; i++) {
    const raw = await allLdEls2.nth(i).textContent();
    try {
      const ld = JSON.parse(raw!);
      if (ld["@type"] === "BreadcrumbList") {
        breadcrumbLd = ld;
        break;
      }
    } catch {
      // skip
    }
  }
  expect(breadcrumbLd).not.toBeNull();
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
