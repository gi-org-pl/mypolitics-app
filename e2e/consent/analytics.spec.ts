import { expect, test } from "@playwright/test";

import { mockAuthApi } from "../account/mockAuthApi";
import { openPage } from "../layout/openPage";
import { mockResultsApi } from "../results/mockResultsApi";
import { RESULT_ID } from "../results/result.fixture";
import { mockSurveyApi } from "../survey/mockSurveyApi";
import { QUESTIONS } from "../survey/survey.fixture";
import { mockAnalytics, readEvents } from "./mockAnalytics";

// A clean browser: no choice stored yet.
test.use({ storageState: { cookies: [], origins: [] } });

// The landing page of a quiz, which reports the quiz seen, and its
// questionnaire, which reports the quiz finished.
const QUIZ_PATH = "/quizzes/mypolitics";
const SURVEY_PATH = "/surveys/mypolitics";
// Longer than the stay of the loader before the result opens, 6 seconds.
const LEAVE_TIMEOUT_MS = 20_000;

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
        .getByRole("dialog", { name: "Cenimy Twoją prywatność" })
        .getByRole("button", { name: "Odrzucam wszystkie" })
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
        .getByRole("dialog", { name: "Cenimy Twoją prywatność" })
        .getByRole("button", { name: "Akceptuję wszystkie" })
        .click();
    });

    await test.step("Then Google Tag Manager loads and the quiz view is queued", async () => {
      await expect.poll(() => requests.length).toBeGreaterThan(0);
      await expect.poll(() => readEvents(page)).toContain("quiz_view");
    });
  });

  test("Scenario: A finished quiz is measured", async ({ page }) => {
    await mockAnalytics(page);

    await test.step("Given a visitor opens the questionnaire of a quiz and accepts all cookies", async () => {
      await mockSurveyApi(page);
      await openPage(page, SURVEY_PATH);
      await page
        .getByRole("dialog", { name: "Cenimy Twoją prywatność" })
        .getByRole("button", { name: "Akceptuję wszystkie" })
        .click();
    });

    await test.step("When they skip the categories, answer every question and skip the last steps", async () => {
      const main = page.getByRole("main");

      await main.getByRole("button", { name: "Pomiń", exact: true }).click();
      for (const question of QUESTIONS) {
        await main
          .getByRole("group", { name: question.text })
          .getByRole("button", {
            name: question.possibleAnswers[0].text,
            exact: true,
          })
          .click();
      }
      await expect(
        page.getByRole("heading", { name: "Twoja tożsamość" }),
      ).toBeVisible();
      await main.getByRole("button", { name: "Pomiń", exact: true }).click();
      await expect(
        page.getByRole("heading", { name: "Zapisz swoje wyniki!" }),
      ).toBeVisible();
      await main.getByRole("button", { name: "Pomiń", exact: true }).click();
    });

    await test.step("Then the result opens and the finished quiz is queued", async () => {
      await expect(page).toHaveURL(/\/results\//, {
        timeout: LEAVE_TIMEOUT_MS,
      });
      await expect.poll(() => readEvents(page)).toContain("survey_finish");
    });
  });

  test("Scenario: Opening a result is measured, never which result", async ({
    page,
  }) => {
    await mockAnalytics(page);

    await test.step("Given a visitor opens a shared result and accepts all cookies", async () => {
      await mockResultsApi(page);
      await openPage(page, `/results/${RESULT_ID}`);
      await page
        .getByRole("dialog", { name: "Cenimy Twoją prywatność" })
        .getByRole("button", { name: "Akceptuję wszystkie" })
        .click();
    });

    await test.step("Then the result view is queued, and nothing queued names the result", async () => {
      await expect.poll(() => readEvents(page)).toContain("results_view");
      expect(
        await page.evaluate(() => JSON.stringify(window.dataLayer ?? [])),
      ).not.toContain(RESULT_ID);
    });
  });

  // A sign-in through Google leaves the page for the API and comes back to
  // the home page; reporting it after the return comes with #573.
  test.fixme("Scenario: A finished sign-in is measured", async ({ page }) => {
    await mockAnalytics(page);
    await mockAuthApi(page);

    await test.step("Given a visitor accepts all cookies on the sign-in page", async () => {
      await openPage(page, "/sign-in");
      await page
        .getByRole("dialog", { name: "Cenimy Twoją prywatność" })
        .getByRole("button", { name: "Akceptuję wszystkie" })
        .click();
    });

    await test.step("When they sign in with Google and the API brings them back", async () => {
      await page.getByRole("button", { name: "Kontynuuj z Google" }).click();
      await expect(page).toHaveURL(/\/$/);
    });

    await test.step("Then the finished sign-in is queued", async () => {
      await expect.poll(() => readEvents(page)).toContain("sign_in_complete");
    });
  });
});
