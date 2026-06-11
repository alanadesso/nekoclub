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

// ── Litter Box history (Track C) ─────────────────────────────────────────────

test("litter box shows timeline and stats strip when multiple eggs are seeded", async ({
  page,
}) => {
  const now = new Date();
  const older = new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000); // 5 days ago
  const middle = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000); // 3 days ago

  // Seed three eggs (including litterbox itself so the markFound() on mount is a
  // no-op and the displayed count stays predictable at 3/13).
  await page.addInitScript((payload) => {
    localStorage.setItem("neko-eggs", payload);
  }, JSON.stringify({
    v: 1,
    found: {
      konami: older.toISOString(),        // oldest
      "deep-scroll": middle.toISOString(), // middle
      litterbox: now.toISOString(),        // newest (page visit — pre-seeded)
    },
  }));

  await page.goto("/litterbox");

  // Stats strip: count chip should show 3/13.
  await expect(page.getByText(/3\/13 found/)).toBeVisible();

  // Timeline section appears (≥2 eggs).
  const timeline = page.getByTestId("egg-timeline");
  await expect(timeline).toBeVisible();

  // Timeline has 3 entries.
  const entries = timeline.locator("li");
  await expect(entries).toHaveCount(3);

  // Chronological order: konami (oldest) → deep-scroll → litterbox (newest).
  await expect(entries.nth(0)).toContainText("Old School Cat");
  await expect(entries.nth(1)).toContainText("Bottom Feeder");
  await expect(entries.nth(2)).toContainText("Home Base");

  // All entries have formatted date labels.
  const timeEls = timeline.locator("time");
  await expect(timeEls.first()).not.toBeEmpty();
  await expect(timeEls.last()).not.toBeEmpty();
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
