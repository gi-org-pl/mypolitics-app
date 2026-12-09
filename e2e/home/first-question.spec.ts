import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { HAPPY_PATH_WINDOWS } from "../layout/windows";
import { mockSurveyApi } from "../survey/mockSurveyApi";
import {
  FIRST_QUESTION_TEXT,
  firstQuestionSurveyFixture,
  SECOND_QUESTION_TEXT,
} from "./first-question.fixture";

startWithDecidedConsent();

const HOME_PATH = "/";
const QUIZ_PATH = "/surveys/mypolitics";
const SECTION_NAME = "Zacznij quiz tutaj";
const NEXT_NAME = "Dalej - pytanie 2";
const QUESTIONS_LEFT = "Zostało 101 pytań do Twojej tożsamości.";
const SAVED = "Zapisaliśmy odpowiedź - kontynuuj quiz";
const MAP_NAME = "Mapa poglądów z Twoją kropką na środku";

const getSection = (page: Page) =>
  page.getByRole("region", { name: SECTION_NAME });

const getAnswers = (page: Page) =>
  getSection(page).getByRole("radiogroup", { name: FIRST_QUESTION_TEXT });

test.describe("Feature: The first question on the home page", () => {
  test.beforeEach(async ({ page }) => {
    await mockSurveyApi(page, firstQuestionSurveyFixture);
  });

  for (const window of HAPPY_PATH_WINDOWS) {
    test(`Scenario: A visitor answers the first question and goes on at the second (${window.label})`, async ({
      page,
    }) => {
      await test.step(`Given a user is on the home page on a ${window.name}`, async () => {
        await page.setViewportSize(window.size);
        await openPage(page, HOME_PATH);
      });

      await test.step("Then the identity quiz's first question and its four answers are there", async () => {
        await getSection(page).scrollIntoViewIfNeeded();
        await expect(
          getSection(page).getByText("pytanie 1 z 102"),
        ).toBeVisible();
        await expect(getAnswers(page).getByRole("radio")).toHaveText([
          "Zdecydowanie za",
          "Częściowo za",
          "Częściowo przeciw",
          "Zdecydowanie przeciw",
        ]);
      });

      await test.step('When they choose "Częściowo za"', async () => {
        await getAnswers(page)
          .getByRole("radio", { name: "Częściowo za" })
          .click();
      });

      await test.step("Then the answers give way to the result, with the focus on the way on", async () => {
        await expect(getAnswers(page)).toHaveCount(0);
        await expect(getSection(page).getByText(QUESTIONS_LEFT)).toBeVisible();
        await expect(
          getSection(page).getByRole("img", { name: MAP_NAME }),
        ).toBeVisible();
        await expect(getSection(page).getByRole("status")).toHaveText(SAVED);
        await expect(page.getByRole("link", { name: NEXT_NAME })).toBeFocused();
      });

      await test.step(`When they press "${NEXT_NAME}"`, async () => {
        await page.getByRole("link", { name: NEXT_NAME }).click();
      });

      await test.step("Then the questionnaire opens at the second question, with the first one done", async () => {
        await expect(page).toHaveURL(QUIZ_PATH);
        await expect(
          page.getByRole("group", { name: SECOND_QUESTION_TEXT }),
        ).toBeVisible();
        // The bar counts in per cent: one question done is more than none.
        await expect(
          page.getByRole("progressbar", { name: "Postęp quizu" }),
        ).not.toHaveAttribute("aria-valuenow", "0");
      });

      await test.step("When they go back a question", async () => {
        await page
          .getByRole("main")
          .getByRole("button", { name: "Poprzednie pytanie", exact: true })
          .click();
      });

      await test.step("Then they are at the question they answered on the home page", async () => {
        await expect(
          page.getByRole("group", { name: FIRST_QUESTION_TEXT }),
        ).toBeVisible();
      });
    });
  }

  test("Scenario: A visitor who asked for less movement answers with the keyboard", async ({
    page,
  }) => {
    await test.step("Given a user who asked for less movement is on the home page", async () => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await openPage(page, HOME_PATH);
    });

    await test.step("When they move to the third answer with the arrows and press Space", async () => {
      const first = getAnswers(page).getByRole("radio", {
        name: "Zdecydowanie za",
      });

      await first.focus();
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("ArrowDown");
      await expect(
        getAnswers(page).getByRole("radio", { name: "Częściowo przeciw" }),
      ).toBeFocused();
      await page.keyboard.press("Space");
    });

    await test.step("Then the result is there, with the focus on the way on", async () => {
      await expect(page.getByRole("link", { name: NEXT_NAME })).toBeFocused();
      await expect(getSection(page).getByText(QUESTIONS_LEFT)).toBeVisible();
    });
  });
});
