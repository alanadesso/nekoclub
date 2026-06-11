import { test, expect } from "@playwright/test";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

async function fireKonami(page: import("@playwright/test").Page) {
  await page.locator("body").click({ position: { x: 5, y: 5 } });
  for (const key of KONAMI) {
    await page.keyboard.press(key, { delay: 60 });
  }
}

test("konami code unlocks an egg and the litter box counts it", async ({
  page,
}) => {
  await page.goto("/");
  await fireKonami(page);

  // eggs.ts stores { v: 1, found: { konami: "<ISO date>" } } under neko-eggs.
  await expect
    .poll(async () =>
      page.evaluate(() => {
        try {
          const raw = localStorage.getItem("neko-eggs");
          if (!raw) return null;
          return JSON.parse(raw)?.found?.konami ?? null;
        } catch {
          return null;
        }
      }),
    )
    .toMatch(/^\d{4}-\d{2}-\d{2}T/);

  await page.goto("/litterbox");
  await expect(page.getByText(/[1-9]\d* of 13 cats found/)).toBeVisible();
  await expect(page.getByText(/found ·/).first()).toBeVisible();
});

test("cat mode is applied pre-paint on reload", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.setItem("neko-mode", "cat"));
  await page.reload();
  // The no-flash inline script in layout.tsx sets data-mode before paint.
  await expect(page.locator("html")).toHaveAttribute("data-mode", "cat");
});

test("theme toggle sets dark mode and persists across reload", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);

  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
  expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("dark");
});

test("home works under reduced motion: stills stay still, eggs still unlock @reduced", async ({
  page,
}) => {
  await page.goto("/");
  const cards = page.locator("article.sticker-card");
  await expect(cards.first()).toBeVisible();

  // GifCard honours prefers-reduced-motion: still frame + opt-in play button.
  const playButtons = page.getByRole("button", { name: "Play GIF animation" });
  const gifCount = await playButtons.count();
  if (gifCount > 0) {
    await expect(playButtons.first()).toBeVisible();
  }

  await fireKonami(page);
  await expect
    .poll(async () =>
      page.evaluate(() => {
        try {
          const raw = localStorage.getItem("neko-eggs");
          return raw ? (JSON.parse(raw)?.found?.konami ?? null) : null;
        } catch {
          return null;
        }
      }),
    )
    .not.toBeNull();
});
