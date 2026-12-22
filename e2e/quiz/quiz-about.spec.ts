import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import {
  RESULT_QUIZ_NAME,
  resultSectionsFixture,
} from "../results/result.fixture";
import { mockSurveyApi } from "../survey/mockSurveyApi";
import {
  ABOUT_QUIZ_AUTHORS,
  ABOUT_QUIZ_DESCRIPTION,
  aboutQuizFixture,
} from "./quiz-about.fixture";

startWithDecidedConsent();

test.describe("Feature: What a quiz is about, who made it and who paid for it", () => {
  test("Scenario: A visitor opens the page of a quiz with authors and a funder", async ({
    page,
  }) => {
    await test.step("Given a quiz with a description, two authors and a funding tag", async () => {
      await mockSurveyApi(page, aboutQuizFixture, resultSectionsFixture);
    });

    await test.step("When they open its page", async () => {
      await openPage(page, "/quizzes/mypolitics");
      await expect(
        page.getByRole("heading", { level: 1, name: RESULT_QUIZ_NAME }),
      ).toBeVisible();
    });

    await test.step("Then they read the description and the names of the authors", async () => {
      const about = page.getByRole("region", { name: "O quizie" });

      await expect(about.getByRole("paragraph")).toHaveText(
        ABOUT_QUIZ_DESCRIPTION,
      );
      await expect(about.getByRole("listitem")).toHaveCount(
        ABOUT_QUIZ_AUTHORS.length,
      );
      for (const name of ABOUT_QUIZ_AUTHORS) {
        await expect(about.getByText(name, { exact: true })).toBeVisible();
      }
    });

    await test.step("And the page ends with the marking of the programme", async () => {
      await expect(
        page.getByText(
          "Sfinansowano ze środków Narodowego Instytutu Wolności – Centrum Rozwoju Społeczeństwa Obywatelskiego w ramach Rządowego Programu Fundusz Młodzieżowy na lata 2022–2033",
          { exact: true },
        ),
      ).toBeVisible();
    });

    await test.step("And the funding tag is not named among the facts or cards", async () => {
      await expect(page.getByText(/funding-/)).toHaveCount(0);
    });
  });
});
