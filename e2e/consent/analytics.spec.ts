import { expect, test } from "@playwright/test";

import {
  MOCK_ACCOUNT,
  MOCK_PASSWORD,
  mockAuthApi,
} from "../account/mockAuthApi";
import { openPage } from "../layout/openPage";
import { mockResultsApi } from "../results/mockResultsApi";
import { RESULT_ID } from "../results/result.fixture";
import { mockSurveyApi } from "../survey/mockSurveyApi";
import { expectShortResults } from "../survey/openFullResult";
import { QUESTIONS } from "../survey/survey.fixture";
import {
  mockAnalytics,
  readEventEntries,
  readEvents,
  readIsTagDisabled,
} from "./mockAnalytics";

// A clean browser: no choice stored yet.
test.use({ storageState: { cookies: [], origins: [] } });

// The landing page of a quiz, which reports the quiz seen, and its
// questionnaire, which reports the quiz finished.
const QUIZ_PATH = "/quizzes/qt-2025";
const SURVEY_PATH = "/surveys/qt-2025";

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

  test("Scenario: A visitor who takes the consent back is no longer measured", async ({
    page,
  }) => {
    const requests = await mockAnalytics(page);

    await test.step("Given a visitor is measured on a quiz", async () => {
      await mockSurveyApi(page);
      await openPage(page, QUIZ_PATH);
      await page
        .getByRole("dialog", { name: "Cenimy Twoją prywatność" })
        .getByRole("button", { name: "Akceptuję wszystkie" })
        .click();
      await expect.poll(() => requests.length).toBe(2);
      expect(await readIsTagDisabled(page)).toBe(false);
    });

    await test.step("When they switch Google Analytics 4 off in the cookie settings", async () => {
      const preferences = page.getByRole("dialog", {
        name: "Cele przetwarzania Twoich danych",
      });

      await page
        .getByRole("contentinfo")
        .getByRole("button", { name: "Ustawienia cookies" })
        .click();
      await preferences
        .getByRole("switch", { name: "Google Analytics 4" })
        .click();
      await preferences
        .getByRole("button", { name: "Akceptuję wybrane" })
        .click();
      await expect(preferences).toBeHidden();
    });

    await test.step("Then the tag on the page is off, and the next page is not reported", async () => {
      await expect.poll(() => readIsTagDisabled(page)).toBe(true);

      const events = await readEvents(page);

      await page
        .getByRole("contentinfo")
        .getByRole("link", { name: "Regulamin" })
        .click();
      await expect(page).toHaveURL(/\/terms$/);
      expect(await readEvents(page)).toEqual(events);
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

    await test.step("Then the short card opens and the finished quiz is queued", async () => {
      await expectShortResults(page);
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

  test("Scenario: A page opened from a result is not told which result", async ({
    page,
  }) => {
    await mockAnalytics(page);

    await test.step("Given a visitor opens a shared result", async () => {
      await mockResultsApi(page);
      await openPage(page, `/results/${RESULT_ID}`);
    });

    await test.step("When they load another page of the site from it", async () => {
      await page.evaluate(() => window.location.assign("/terms"));
      await expect(page).toHaveURL(/\/terms$/);
      await expect(page.getByRole("contentinfo")).toBeVisible();
    });

    await test.step("Then that page sees the site as its referrer, without the result", async () => {
      expect(await page.evaluate(() => document.referrer)).toBe(
        `${new URL(page.url()).origin}/`,
      );
    });
  });

  test("Scenario: A finished sign-in is measured", async ({ page }) => {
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

    await test.step("Then the finished sign-in is queued, with Google", async () => {
      await expect
        .poll(() => readEventEntries(page))
        .toContainEqual({ event: "sign_in_complete", method: "google" });
    });
  });

  test("Scenario: A sign-in with a password is measured once, without who", async ({
    page,
  }) => {
    await mockAnalytics(page);
    await mockAuthApi(page);

    await test.step("Given a visitor accepts all cookies on the sign-in page", async () => {
      await openPage(page, "/sign-in");
      await page
        .getByRole("dialog", { name: "Cenimy Twoją prywatność" })
        .getByRole("button", { name: "Akceptuję wszystkie" })
        .click();
    });

    await test.step("When they sign in with their e-mail address and password", async () => {
      await page.getByLabel("E-mail").fill(MOCK_ACCOUNT.email);
      await page.getByLabel("Hasło", { exact: true }).fill(MOCK_PASSWORD);
      await page.getByRole("button", { name: "Zaloguj się" }).click();
      await expect(page).toHaveURL(/\/$/);
    });

    await test.step("Then one finished sign-in is queued, with the password, and nothing names the person", async () => {
      await expect
        .poll(() => readEventEntries(page))
        .toContainEqual({ event: "sign_in_complete", method: "password" });
      expect(
        (await readEvents(page)).filter((name) => name === "sign_in_complete"),
      ).toHaveLength(1);
      const queued = await page.evaluate(() =>
        JSON.stringify(window.dataLayer ?? []),
      );
      expect(queued).not.toContain(MOCK_ACCOUNT.email);
      expect(queued).not.toContain(MOCK_ACCOUNT.id);
    });
  });
});
