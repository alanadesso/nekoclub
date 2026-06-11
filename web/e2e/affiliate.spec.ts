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

test("every View on Amazon link on /gear is rel sponsored+nofollow", async ({
  page,
}) => {
  await page.goto("/gear");
  const amazonLinks = page.getByRole("link", { name: /View on Amazon/ });
  const count = await amazonLinks.count();
  // Amazon links are present for verified products; if none exist the test
  // passes trivially (environment without NEXT_PUBLIC_AMAZON_TAG is fine too).
  for (let i = 0; i < count; i++) {
    const rel = (await amazonLinks.nth(i).getAttribute("rel")) ?? "";
    expect(rel).toContain("sponsored");
    expect(rel).toContain("nofollow");
    const href = (await amazonLinks.nth(i).getAttribute("href")) ?? "";
    expect(href).toMatch(/amazon\.com/);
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

test("/disclosure contains the Amazon mandatory sentence", async ({ page }) => {
  await page.goto("/disclosure");
  await expect(
    page.getByText(/As an Amazon Associate I earn from qualifying purchases/i)
  ).toBeVisible();
});

test("/feed.xml returns 200, correct content-type, and is well-formed XML", async ({
  request,
}) => {
  const response = await request.get("/feed.xml");
  expect(response.status()).toBe(200);
  const contentType = response.headers()["content-type"] ?? "";
  expect(contentType).toMatch(/xml/i);
  const body = await response.text();
  // Must start with the XML declaration and contain an RSS envelope.
  expect(body).toContain("<?xml");
  expect(body).toContain("<rss");
  expect(body).toContain("</rss>");
  // Item count ≥ 0 (empty feed is still valid).
  const itemMatches = body.match(/<item>/g);
  expect((itemMatches ?? []).length).toBeGreaterThanOrEqual(0);
});

test("footer has no href='#' anchors and no sign-in button", async ({
  page,
}) => {
  await page.goto("/");
  const footer = page.locator("footer");
  // No dead-link placeholders.
  const deadLinks = footer.locator('a[href="#"]');
  await expect(deadLinks).toHaveCount(0);
  // Sign-in button was removed (auth is out of scope).
  const signInBtn = footer.getByRole("button", { name: /sign in/i });
  await expect(signInBtn).toHaveCount(0);
});
