import { readFileSync } from "node:fs";
import path from "node:path";
import { expect, type Page, test } from "@playwright/test";

import { mockResultsApi } from "../../e2e/results/mockResultsApi";
import { mockSurveyApi } from "../../e2e/survey/mockSurveyApi";
import type { ScreenshotPlan, Shot } from "./plan.ts";

// One picture per shot of the plan: the page only, at the size of its
// viewport and as long as its content, once it stands still.

const outDir = path.resolve(process.env.SCREENSHOTS_DIR ?? "screenshots-out");
const plan = JSON.parse(
  readFileSync(path.join(outDir, "plan.json"), "utf8"),
) as ScreenshotPlan;

// The same moment in every run, so a date on a page never changes a picture.
const FIXED_TIME = new Date("2026-06-01T10:00:00+02:00");

// The API of the app is answered with the fixtures of the e2e suite, and
// every other request to it is aborted: no picture shows live data.
const mockApi = async (page: Page, shot: Shot) => {
  if (shot.api === "results") await mockResultsApi(page);
  if (shot.api === "survey") await mockSurveyApi(page);
};

// Storybook marks the body once the story has rendered, or once it could not.
const waitForStory = async (page: Page, shot: Shot) => {
  const body = page.locator("body");

  await expect(body).toHaveClass(/sb-show-(main|errordisplay|nopreview)/);
  await expect(body, `story ${shot.target} did not render`).toHaveClass(
    /sb-show-main/,
  );
};

for (const shot of plan.shots) {
  test(shot.fileName, async ({ page }) => {
    await page.setViewportSize(shot.viewport);
    await page.clock.setFixedTime(FIXED_TIME);
    await mockApi(page, shot);
    await page.goto(shot.url);

    if (shot.kind === "story") await waitForStory(page, shot);

    await page.waitForLoadState("networkidle");
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    await page.screenshot({
      path: path.join(outDir, "shots", shot.fileName),
      fullPage: true,
      animations: "disabled",
      caret: "hide",
      scale: "css",
    });
  });
}
