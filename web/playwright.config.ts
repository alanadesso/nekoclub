import { defineConfig, devices } from "@playwright/test";

// The committed web/data/nekoclub.db is the test fixture: tests run against the
// production build (`pnpm start`) so they exercise the same statically
// prerendered feeds Vercel serves. Keep every assertion content-agnostic —
// the db is regenerated daily by the agents.
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
      grepInvert: /@reduced/,
      // The @mobile spec needs a touch viewport (hamburger menu) — mobile project only.
      testIgnore: /mobile\.spec\.ts/,
    },
    {
      name: "reduced-motion",
      use: {
        ...devices["Desktop Chrome"],
        contextOptions: { reducedMotion: "reduce" },
      },
      grep: /@reduced/,
    },
    {
      // Touch device pass: the @mobile spec plus the smoke tests on a phone
      // viewport, to catch overflow/tap-target regressions.
      name: "mobile",
      use: { ...devices["iPhone 12"] },
      testMatch: /(mobile|smoke)\.spec\.ts/,
      grepInvert: /@reduced/,
    },
  ],
  webServer: {
    command: "pnpm start",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
