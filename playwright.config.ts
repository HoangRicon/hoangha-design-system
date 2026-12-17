import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  expect: { timeout: 15000 },
  fullyParallel: true,
  workers: 3,
  timeout: 60000,
  use: {
    channel: "chrome",
    baseURL: process.env.TEST_URL || "http://localhost:3100",
    viewport: { width: 1440, height: 960 },
    trace: "retain-on-failure",
  },
  webServer: process.env.TEST_URL
    ? undefined
    : {
        command: "npm run dev -- -p 3100",
        url: "http://localhost:3100",
        reuseExistingServer: true,
        timeout: 120000,
      },
});
