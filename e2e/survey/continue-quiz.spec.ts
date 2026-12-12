import { type Browser, expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockSurveyApi } from "./mockSurveyApi";
import { PROJECT_ID, QUESTIONS, SURVEY_ID } from "./survey.fixture";

startWithDecidedConsent();

// A quiz that was begun and not finished is offered to be continued on its
// start buttons, and continues at the question it was left at: after a
// reload, and in a browser that was closed and opened again. The quiz of the
// mock is read the way the API serves it - through its project, as the
// project's latest survey - so the identifier of the quiz (its survey) is not
// the one its slug names (its project).

const HOME_PATH = "/";
const LANDING_PATH = "/quizzes/mypolitics";
const QUIZ_PATH = "/surveys/mypolitics";
const CATEGORIES_PROMPT = "Wybierz 1 najważniejszy dla Ciebie temat.";
const CONTINUE = "Kontynuuj quiz";
const [FIRST_QUESTION, SECOND_QUESTION, THIRD_QUESTION] = QUESTIONS;

type Question = (typeof QUESTIONS)[number];

const getButton = (page: Page, name: string) =>
  page.getByRole("main").getByRole("button", { name, exact: true });

const getAnswers = (page: Page, question: Question) =>
  page.getByRole("group", { name: question.text });

const expectQuestion = async (page: Page, question: Question) => {
  await expect(getAnswers(page, question)).toBeVisible();
  await expect(page.getByText(question.text, { exact: true })).toBeVisible();
};

const answer = async (page: Page, question: Question, text: string) => {
  await expectQuestion(page, question);
  await getAnswers(page, question)
    .getByRole("button", { name: text, exact: true })
    .click();
};

const openHydrated = async (page: Page, path: string) => {
  await openPage(page, path);
  await expect(page.locator("[data-prehydration]")).toHaveCount(0);
};

const getContinueLink = (page: Page) =>
  page.getByRole("link", { name: CONTINUE }).first();

const getStoredSessionKeys = (page: Page) =>
  page.evaluate(() =>
    Object.keys(localStorage).filter((key) => key.includes("survey-session")),
  );

// A browser closed and opened again: a new context with what the storage of
// the old one held, and the mock of the API on its page.
const reopenBrowser = async (
  browser: Browser,
  page: Page,
  baseURL: string | undefined,
) => {
  const storageState = await page.context().storageState();

  await page.context().close();

  const context = await browser.newContext({ baseURL, storageState });
  const reopened = await context.newPage();

  await mockSurveyApi(reopened);

  return reopened;
};

test.describe("Feature: Continuing a quiz that was begun", () => {
  test.beforeEach(async ({ page }) => {
    await mockSurveyApi(page);
  });

  test("Scenario: A taker who answered two questions is offered to continue and resumes at the third, after a reload and after the browser was closed", async ({
    page,
    browser,
    baseURL,
  }) => {
    await test.step("Given a taker picks a category and answers two questions of the identity quiz", async () => {
      await openPage(page, QUIZ_PATH);
      await page
        .getByRole("group", { name: CATEGORIES_PROMPT })
        .getByRole("button", { name: "Ekologia" })
        .click();
      await getButton(page, "Idziemy dalej").click();
      await answer(page, FIRST_QUESTION, "Częściowo za");
      await answer(page, SECOND_QUESTION, "Z atomu");
      await expectQuestion(page, THIRD_QUESTION);
    });

    await test.step("When they reload the page", async () => {
      await page.reload();
    });

    await test.step("Then they are at the third question", async () => {
      await expectQuestion(page, THIRD_QUESTION);
    });

    await test.step(`When they open the landing page of the quiz`, async () => {
      await openHydrated(page, LANDING_PATH);
    });

    await test.step(`Then its start reads "${CONTINUE}", and it leads back to the third question`, async () => {
      await expect(getContinueLink(page)).toBeVisible();
      await expect(
        page.getByRole("link", { name: "Rozwiąż quiz" }),
      ).toHaveCount(0);
      await getContinueLink(page).click();
      await expect(page).toHaveURL(QUIZ_PATH);
      await expectQuestion(page, THIRD_QUESTION);
    });

    await test.step(`When they open the home page, the hero's start reads "${CONTINUE}"`, async () => {
      await openHydrated(page, HOME_PATH);
      await expect(getContinueLink(page)).toBeVisible();
      await expect(
        page.getByRole("link", { name: "Rozpocznij quiz" }),
      ).toHaveCount(0);
    });

    await test.step("And the progress is kept for good under the key of the quiz's project", async () => {
      expect(await getStoredSessionKeys(page)).toEqual([
        `mypolitics:survey-session:${PROJECT_ID}`,
      ]);
      expect(PROJECT_ID).not.toBe(SURVEY_ID);
    });

    const reopened =
      await test.step("When they close the browser and open the landing page again", async () => {
        const next = await reopenBrowser(browser, page, baseURL);

        await openHydrated(next, LANDING_PATH);

        return next;
      });

    await test.step(`Then its start still reads "${CONTINUE}", and it leads back to the third question`, async () => {
      await expect(getContinueLink(reopened)).toBeVisible();
      await getContinueLink(reopened).click();
      await expect(reopened).toHaveURL(QUIZ_PATH);
      await expectQuestion(reopened, THIRD_QUESTION);
    });

    await reopened.context().close();
  });

  test("Scenario: Progress an earlier version of the app kept under the key of the survey is offered to be continued once the landing page reads the quiz", async ({
    page,
  }) => {
    await test.step("Given the taker's progress was kept under the key of the survey", async () => {
      await openPage(page, QUIZ_PATH);
      await page
        .getByRole("group", { name: CATEGORIES_PROMPT })
        .getByRole("button", { name: "Ekologia" })
        .click();
      await getButton(page, "Idziemy dalej").click();
      await answer(page, FIRST_QUESTION, "Częściowo za");
      await expectQuestion(page, SECOND_QUESTION);
      // Moved on a page that holds no session, so nothing writes it back.
      await openPage(page, HOME_PATH);
      await page.evaluate(
        ([from, to]) => {
          const text = localStorage.getItem(from);

          if (text === null) throw new Error("No record to move");

          localStorage.removeItem(from);
          localStorage.setItem(to, text);
        },
        [
          `mypolitics:survey-session:${PROJECT_ID}`,
          `mypolitics:survey-session:${SURVEY_ID}`,
        ],
      );
    });

    await test.step("When they open the landing page of the quiz", async () => {
      await openHydrated(page, LANDING_PATH);
    });

    await test.step(`Then its start reads "${CONTINUE}", the record is under the key of the project, and the quiz resumes at the second question`, async () => {
      await expect(getContinueLink(page)).toBeVisible();
      expect(await getStoredSessionKeys(page)).toEqual([
        `mypolitics:survey-session:${PROJECT_ID}`,
      ]);
      await getContinueLink(page).click();
      await expectQuestion(page, SECOND_QUESTION);
    });
  });
});
