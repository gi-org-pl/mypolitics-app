import { expect, test } from "@playwright/test";

import { openPage } from "../layout/openPage";
import { mockSurveyApi } from "../survey/mockSurveyApi";
import { mockAnalytics, readEvents } from "./mockAnalytics";

// A clean browser: no choice stored yet.
test.use({ storageState: { cookies: [], origins: [] } });

const QUIZ_PATH = "/quizzes/mypolitics";

test.describe("Feature: Analytics behind cookie consent", () => {
  test("Scenario: Nothing is measured before and after refusing", async ({
    page,
  }) => {
    const requests = await mockAnalytics(page);

    await test.step("Given a visitor opens a quiz for the first time", async () => {
      await mockSurveyApi(page);
      await openPage(page, QUIZ_PATH);
    });

    await test.step("When they refuse what is optional", async () => {
      await page
        .getByRole("region", { name: "Pliki cookies" })
        .getByRole("button", { name: "Odrzucam opcjonalne" })
        .click();
    });

    await test.step("Then Google Tag Manager is never asked for and no event is queued", async () => {
      await page.reload();
      await expect(page.getByRole("contentinfo")).toBeVisible();
      expect(requests).toEqual([]);
      expect(await readEvents(page)).toEqual([]);
    });
  });

  test("Scenario: A visitor who accepts analytics is measured", async ({
    page,
  }) => {
    const requests = await mockAnalytics(page);

    await test.step("Given a visitor opens a quiz for the first time", async () => {
      await mockSurveyApi(page);
      await openPage(page, QUIZ_PATH);
      expect(requests).toEqual([]);
    });

    await test.step("When they accept all cookies", async () => {
      await page
        .getByRole("region", { name: "Pliki cookies" })
        .getByRole("button", { name: "Akceptuję wszystkie" })
        .click();
    });

    await test.step("Then Google Tag Manager loads and the quiz view is queued", async () => {
      await expect.poll(() => requests.length).toBeGreaterThan(0);
      await expect.poll(() => readEvents(page)).toContain("quiz_view");
    });
  });
});
