import { readFileSync } from "node:fs";
import path from "node:path";
import { defineConfig, devices } from "@playwright/test";

import {
  APP_ORIGIN,
  APP_PORT,
  type ScreenshotPlan,
  STORYBOOK_ORIGIN,
  STORYBOOK_PORT,
} from "./plan.ts";

// Takes the pictures of SCREENSHOTS_DIR/plan.json (see cli.ts) from builds
// that are already there: storybook-static/ for stories, build/ for routes.
// Run from the root of the repository:
//   npx playwright test -c scripts/screenshots/playwright.config.ts

const outDir = path.resolve(process.env.SCREENSHOTS_DIR ?? "screenshots-out");
const plan = JSON.parse(
  readFileSync(path.join(outDir, "plan.json"), "utf8"),
) as ScreenshotPlan;
const hasShotsOf = (kind: string) =>
  plan.shots.some((shot) => shot.kind === kind);

export default defineConfig({
  testDir: ".",
  testMatch: "capture.spec.ts",
  outputDir: path.join(outDir, "test-results"),
  forbidOnly: true,
  retries: 1,
  reporter: "list",
  use: {
    ...devices["Desktop Chrome"],
    deviceScaleFactor: 1,
    locale: "pl-PL",
    timezoneId: "Europe/Warsaw",
    colorScheme: "light",
    reducedMotion: "reduce",
  },
  webServer: [
    ...(hasShotsOf("story")
      ? [
          {
            command: `yarn vite preview --config vite-storybook.config.ts --outDir storybook-static --host 127.0.0.1 --port ${STORYBOOK_PORT} --strictPort`,
            url: `${STORYBOOK_ORIGIN}/iframe.html`,
            cwd: process.cwd(),
            reuseExistingServer: false,
            timeout: 60_000,
          },
        ]
      : []),
    ...(hasShotsOf("route")
      ? [
          {
            command: `yarn preview --host 127.0.0.1 --port ${APP_PORT} --strictPort`,
            url: APP_ORIGIN,
            cwd: process.cwd(),
            reuseExistingServer: false,
            timeout: 60_000,
          },
        ]
      : []),
  ],
});
