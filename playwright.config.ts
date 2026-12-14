import { defineConfig } from "playwright/test";

const baseURL = "http://127.0.0.1:3173";

export default defineConfig({
  testDir: "./tests/browser",
  workers: 1,
  timeout: 90_000,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  snapshotPathTemplate: "{testDir}/../../.visual-tests/{platform}/{arg}{ext}",
  updateSnapshots: "none",
  use: {
    baseURL,
    browserName: "chromium",
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    },
    reducedMotion: "reduce",
    screenshot: "only-on-failure",
    locale: "ko-KR",
  },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3173",
    url: baseURL,
    reuseExistingServer: false,
  },
});
