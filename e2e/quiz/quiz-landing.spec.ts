import { expect, test } from "@playwright/test";

import { openPage } from "../layout/openPage";
import { mockSurveyApi } from "../survey/mockSurveyApi";
import { QUIZ_NAME } from "../survey/survey.fixture";

const LANDING_PATH = "/quizzes/mypolitics";
const SURVEY_PATH = "/surveys/mypolitics";
const LEGACY_SURVEY_PATH = "/surveys/mypolitics/5f2c0d8e1a2b3c4d5e6f7a8b";
const UNKNOWN_LANDING_PATH = "/quizzes/nie-ma-takiego-quizu";
const UNKNOWN_LEGACY_PATH = "/surveys/nie-ma-takiego-quizu/abc";
const NOT_FOUND_HEADING = /to jest błąd 404/i;

test.describe("Feature: The landing page of a quiz", () => {
  test.beforeEach(async ({ page }) => {
    await mockSurveyApi(page);
  });

  test("Scenario: A visitor opens the landing page of a quiz and starts it", async ({
    page,
  }) => {
    await test.step("Given a visitor opens the landing page of a migrated quiz", async () => {
      await openPage(page, LANDING_PATH);
    });

    await test.step("Then they see the name of the quiz, its facts and a link to its questionnaire", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: QUIZ_NAME }),
      ).toBeVisible();
      // The fixture has four questions and takes a minute; its project sends
      // no count of takers, so that chip is left out.
      await expect(
        page.getByRole("main").getByRole("list").first().getByRole("listitem"),
      ).toHaveText(["4 pytania", "ok. 1 min"]);
      await expect(
        page.getByRole("link", { name: "Rozwiąż quiz" }),
      ).toHaveAttribute("href", SURVEY_PATH);
    });

    await test.step('When they press "Rozwiąż quiz"', async () => {
      await page.getByRole("link", { name: "Rozwiąż quiz" }).click();
    });

    await test.step("Then the questionnaire of the quiz opens", async () => {
      await expect(page).toHaveURL(SURVEY_PATH);
      await expect(
        page.getByRole("main").getByText(QUIZ_NAME, { exact: true }),
      ).toBeVisible();
    });
  });

  test("Scenario: A visitor follows a link to a session of the legacy app", async ({
    page,
  }) => {
    await test.step("Given a visitor is on the landing page", async () => {
      await openPage(page, LANDING_PATH);
    });

    await test.step("When they open the legacy address of a session of the quiz", async () => {
      await openPage(page, LEGACY_SURVEY_PATH);
    });

    await test.step("Then the address becomes the questionnaire of the quiz", async () => {
      await expect(page).toHaveURL(SURVEY_PATH);
      await expect(
        page.getByRole("main").getByText(QUIZ_NAME, { exact: true }),
      ).toBeVisible();
    });

    await test.step("And going back leaves the legacy address out of the history", async () => {
      await page.goBack();
      await expect(page).toHaveURL(LANDING_PATH);
    });
  });

  test("Scenario: A visitor opens the addresses of a quiz the app does not have", async ({
    page,
  }) => {
    for (const path of [UNKNOWN_LANDING_PATH, UNKNOWN_LEGACY_PATH]) {
      await test.step(`When they open ${path}`, async () => {
        await openPage(page, path);
      });

      await test.step("Then they see the not-found page at that address", async () => {
        await expect(
          page.getByRole("heading", { level: 1, name: NOT_FOUND_HEADING }),
        ).toBeVisible();
        await expect(page).toHaveURL(path);
      });
    }
  });
});
