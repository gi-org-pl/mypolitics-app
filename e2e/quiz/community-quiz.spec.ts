import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import {
  resultSectionsFixture,
  resultSurveyFixture,
} from "../results/result.fixture";
import { mockSurveyApi } from "../survey/mockSurveyApi";
import { SURVEY_ID } from "../survey/survey.fixture";

startWithDecidedConsent();

const QUIZ_NAME = "Woda w mieście";
const MAIN_PATH = "/quizzes/woda-w-miescie";

// A fictional quiz of the community, published with two slugs - the main
// one first, then an older one - in a project the app keeps no slug for.
const communityQuiz = {
  ...resultSurveyFixture,
  projectId: "0c1d2e3f-5b6a-4798-8a9b-4f1e2d3c4a5b",
  type: "COMMUNITY",
  status: "PUBLISHED",
  title: QUIZ_NAME,
  slugs: ["woda-w-miescie", "stara-woda"],
};

test.describe("Feature: The page of a quiz of the community", () => {
  test.beforeEach(async ({ page }) => {
    await mockSurveyApi(page, communityQuiz, resultSectionsFixture);
  });

  test("Scenario: A visitor opens a quiz of the community at its slug and starts it", async ({
    page,
  }) => {
    await test.step("When they open the address of the quiz", async () => {
      await openPage(page, MAIN_PATH);
    });

    await test.step("Then they see its landing page, titled with the quiz, with its start at the same slug", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: QUIZ_NAME }),
      ).toBeVisible();
      await expect(page).toHaveTitle(`${QUIZ_NAME} | myPolitics`);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `https://mypolitics.pl${MAIN_PATH}`,
      );
      for (const link of await page
        .getByRole("link", { name: "Rozwiąż quiz" })
        .all()) {
        await expect(link).toHaveAttribute("href", "/surveys/woda-w-miescie");
      }
    });

    await test.step('When they press "Rozwiąż quiz"', async () => {
      await page.getByRole("link", { name: "Rozwiąż quiz" }).first().click();
    });

    await test.step("Then the questionnaire of the quiz opens at its slug", async () => {
      await expect(page).toHaveURL("/surveys/woda-w-miescie");
      await expect(
        page.getByRole("main").getByText(QUIZ_NAME, { exact: true }).last(),
      ).toBeVisible();
    });
  });

  test("Scenario: A visitor follows an older link of the quiz", async ({
    page,
  }) => {
    for (const path of ["/quizzes/stara-woda", `/quizzes/${SURVEY_ID}`]) {
      await test.step(`When they open ${path}`, async () => {
        await openPage(page, path);
      });

      await test.step("Then the page moves to the main slug of the quiz", async () => {
        await expect(page).toHaveURL(MAIN_PATH);
        await expect(
          page.getByRole("heading", { level: 1, name: QUIZ_NAME }),
        ).toBeVisible();
      });
    }
  });

  test("Scenario: A visitor opens a draft by its identifier", async ({
    page,
  }) => {
    await test.step("Given a quiz of the community that is still a draft", async () => {
      // Registered after the published quiz of the feature, so it is asked
      // first.
      await mockSurveyApi(
        page,
        { ...communityQuiz, status: "DRAFT", slugs: [] },
        resultSectionsFixture,
      );
    });

    await test.step("When they open the address of its identifier", async () => {
      await openPage(page, `/quizzes/${SURVEY_ID}`);
    });

    await test.step("Then they see the not-found page, not the draft", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: /to jest błąd 404/i }),
      ).toBeVisible();
      await expect(
        page.getByRole("heading", { level: 1, name: QUIZ_NAME }),
      ).toHaveCount(0);
      await expect(page).toHaveURL(`/quizzes/${SURVEY_ID}`);
    });
  });

  test("Scenario: A visitor opens a word of the API's own addresses", async ({
    page,
  }) => {
    const surveyRequests: string[] = [];

    page.on("request", (request) => {
      if (new URL(request.url()).pathname.includes("/v1/survey/")) {
        surveyRequests.push(request.url());
      }
    });

    await test.step("When they open /quizzes/all", async () => {
      await openPage(page, "/quizzes/all");
    });

    await test.step("Then they see the not-found page, and the API is not asked", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: /to jest błąd 404/i }),
      ).toBeVisible();
      expect(surveyRequests).toEqual([]);
    });
  });

  test("Scenario: A visitor opens a slug no quiz has", async ({ page }) => {
    await test.step("When they open it", async () => {
      await openPage(page, "/quizzes/nikt-nie-ma-tego-adresu");
    });

    await test.step("Then they see the not-found page, not to be indexed", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: /to jest błąd 404/i }),
      ).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        "content",
        /noindex/,
      );
    });
  });
});
