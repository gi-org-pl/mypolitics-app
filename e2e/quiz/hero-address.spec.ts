import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockSurveyApi } from "../survey/mockSurveyApi";
import { QUIZ_NAME } from "../survey/survey.fixture";

startWithDecidedConsent();

// The standing address of the quiz in the hero of the home page: no quiz has
// it, and it leads to the pages of the one the home page shows there now.
const HOME_PATH = "/";
const STANDING_SURVEY_PATH = "/surveys/mypolitics";
const STANDING_LANDING_PATH = "/quizzes/mypolitics";
const HERO_LANDING_PATH = "/quizzes/qt-2025";
const HERO_START = "Rozpocznij quiz";
const REST = "?utm_source=plakat#top";
// The quiz that had the address before; the people of a comparison link there
// have results of this one.
const FORMER_SURVEY_PATH = "/surveys/qt-2025";
const COMPARISON = "?compare=0b9f3c1e-5a7d-4e2b-9c41-7f6a2d8e1b35";

test.describe("Feature: The standing address of the quiz in the hero", () => {
  test.beforeEach(async ({ page }) => {
    await mockSurveyApi(page);
  });

  test("Scenario: A visitor opens the standing address and goes back", async ({
    page,
  }) => {
    let start = "";

    await test.step("Given a visitor is on the home page, where the hero starts its quiz", async () => {
      await openPage(page, HOME_PATH);

      start =
        (await page
          .getByRole("main")
          .getByRole("link", { name: HERO_START })
          .getAttribute("href")) ?? "";

      expect(start).toMatch(/^\/surveys\/(?!mypolitics$)[^/]+$/);
      // WebKit aborts a goto made while the page it leaves is still fetching.
      await page.waitForLoadState("networkidle");
    });

    await test.step(`When they open ${STANDING_SURVEY_PATH}`, async () => {
      await openPage(page, `${STANDING_SURVEY_PATH}${REST}`);
    });

    await test.step("Then the questionnaire the hero starts opens, with the rest of the address", async () => {
      await expect(page).toHaveURL(`${start}${REST}`);
      await expect(
        page.getByRole("main").getByText(QUIZ_NAME, { exact: true }).last(),
      ).toBeVisible();
    });

    await test.step("And going back leaves the standing address out of the history", async () => {
      await page.goBack();
      await expect(page).toHaveURL(HOME_PATH);
    });
  });

  test("Scenario: A visitor opens the standing address of the landing page", async ({
    page,
  }) => {
    await test.step(`When a visitor opens ${STANDING_LANDING_PATH}`, async () => {
      await openPage(page, `${STANDING_LANDING_PATH}${REST}`);
    });

    await test.step("Then the landing page of the quiz in the hero opens, with the rest of the address", async () => {
      await expect(page).toHaveURL(`${HERO_LANDING_PATH}${REST}`);
      await expect(
        page.getByRole("heading", { level: 1, name: QUIZ_NAME }),
      ).toBeVisible();
    });
  });

  test("Scenario: A visitor joins a comparison through a link with the standing address", async ({
    page,
  }) => {
    await test.step("When a visitor opens a comparison link made before the quiz moved", async () => {
      await openPage(page, `${STANDING_SURVEY_PATH}${COMPARISON}`);
    });

    await test.step("Then the questionnaire of the compared quiz opens, with the people of the link", async () => {
      await expect(page).toHaveURL(`${FORMER_SURVEY_PATH}${COMPARISON}`);
      await expect(
        page.getByRole("main").getByText(QUIZ_NAME, { exact: true }).last(),
      ).toBeVisible();
    });
  });
});
