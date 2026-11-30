import { defineConfig, devices } from "@playwright/test";

/* E2E runs against the static export (npm run build first). Set BASE_URL to test the live site instead. */
const live = process.env.BASE_URL;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: live ?? "http://localhost:4173",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: live
    ? undefined
    : { command: "node scripts/serve.mjs 4173", url: "http://localhost:4173/", reuseExistingServer: !process.env.CI, timeout: 30_000 },
});
