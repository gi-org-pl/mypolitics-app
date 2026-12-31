import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockProbe } from "./mockProbe";
import { mockSurveyApi, type SurveyApiMock } from "./mockSurveyApi";
import { openFullResult } from "./openFullResult";
import { QUESTIONS, SURVEY_ID } from "./survey.fixture";
import { PROBE_ID, PROBE_NAME, PROBE_QUESTIONS } from "./survey-probe.fixture";

startWithDecidedConsent();

const QUIZ_PATH = "/surveys/qt-2025";
const DEMOGRAPHICS_STORAGE_KEY = "mypolitics:demographics";
const REMEMBERED_DEMOGRAPHICS = {
  age: "104",
  gender: "female",
  residenceAreaSize: "village",
  education: "secondary",
};
const EMAIL_HEADING = "Zapisz swoje wyniki!";
const QUIZ_ANSWERS = [
  "Zdecydowanie za",
  "Ze źródeł odnawialnych",
  "Zdecydowanie przeciw",
  "Częściowo przeciw",
];

const getButton = (page: Page, name: string) =>
  page.getByRole("main").getByRole("button", { name, exact: true });

const getAnswer = (page: Page, question: string, name: string) =>
  page
    .getByRole("group", { name: question })
    .getByRole("button", { name, exact: true });

const answerQuiz = async (page: Page) => {
  await openPage(page, QUIZ_PATH);
  await getButton(page, "Pomiń").click();

  for (const [index, { text }] of QUESTIONS.entries()) {
    await getAnswer(page, text, QUIZ_ANSWERS[index]).click();
  }

  await expect(page.getByRole("heading", { name: PROBE_NAME })).toBeVisible();
};

// Answers the first question of the study and skips the others.
const takeProbe = async (page: Page) => {
  const [first, ...others] = PROBE_QUESTIONS;

  await getButton(page, "Mam 1 min, wypełniam").click();
  await getAnswer(page, first.text, "Raczej tak").click();

  for (const { text } of others) {
    await expect(page.getByRole("group", { name: text })).toBeVisible();
    await getButton(page, "Pomiń").click();
  }
};

const chooseOption = async (page: Page, field: string, option: string) => {
  await getButton(page, field).click();
  await page.getByRole("menuitemradio", { name: option, exact: true }).click();
  await expect(getButton(page, field)).toHaveAccessibleDescription(option);
};

const giveDemographics = async (page: Page, age: string) => {
  await expect(
    page.getByRole("heading", { name: "Twoja tożsamość" }),
  ).toBeVisible();
  await expect(getButton(page, "Pomiń")).toHaveCount(0);
  await expect(getButton(page, "Zobacz wyniki")).toBeDisabled();

  await chooseOption(page, "Wiek", age);
  await chooseOption(page, "Płeć", "Wolę nie podawać");
  await chooseOption(
    page,
    "Wielkość miejsca zamieszkania",
    "Miasto od 50 do 200 tys. mieszkańców",
  );
  await chooseOption(page, "Wykształcenie", "Wyższe");
  await getButton(page, "Zobacz wyniki").click();
};

// The build the tests run against may ask for an address before the result.
const passEmailCard = async (page: Page) => {
  await expect(
    page.getByRole("heading", { name: EMAIL_HEADING }),
  ).toBeVisible();
  await getButton(page, "Pomiń").click();
};

test.describe("Feature: The survey of a study at the end of a quiz", () => {
  let api: SurveyApiMock;

  // A scenario that reaches the result waits out the stay of the loader.
  test.describe.configure({ timeout: 60_000 });

  test.beforeEach(async ({ page }) => {
    api = await mockSurveyApi(page);
    await mockProbe(page);
  });

  test("Scenario: An adult takes the survey, and it is stored apart from the quiz", async ({
    page,
  }) => {
    await test.step("Given a user answered the last question of a quiz and was offered the survey", async () => {
      await answerQuiz(page);
    });

    await test.step("When they take it to its end, one question answered and the rest skipped, and give the demographics it needs", async () => {
      await takeProbe(page);
      await giveDemographics(page, "18-29 lat");
      await passEmailCard(page);
    });

    await test.step("Then the quiz and the survey are stored as two results that do not name each other", async () => {
      await expect.poll(() => api.results).toHaveLength(2);

      const [quiz, probe] = api.results as { sessionId: string }[];

      expect(quiz).toMatchObject({ surveyId: SURVEY_ID });
      expect(quiz).toHaveProperty("answers.length", QUESTIONS.length);
      expect(probe).toMatchObject({
        surveyId: PROBE_ID,
        demographics: { age: 103 },
      });
      expect(probe).toHaveProperty("answers.length", 1);
      expect(JSON.stringify(probe)).not.toContain(quiz.sessionId);
      expect(JSON.stringify(quiz)).not.toContain(probe.sessionId);
    });

    await test.step("And the full result is the one of the quiz", async () => {
      await openFullResult(page);
      await expect(page).toHaveURL(
        `/results/${(api.results[0] as { sessionId: string }).sessionId}`,
      );
    });
  });

  test("Scenario: A person under 16 takes the survey, and it is not sent", async ({
    page,
  }) => {
    await test.step("Given a user took the survey at the end of a quiz", async () => {
      await answerQuiz(page);
      await takeProbe(page);
    });

    await test.step("When they give an age under 16", async () => {
      await giveDemographics(page, "15 lat lub mniej");
    });

    await test.step("Then they are told that the answers were not sent, and get the result of the quiz", async () => {
      await expect(
        page.getByText(/^Twoich odpowiedzi z badania nie wysłaliśmy/),
      ).toBeVisible();
      await openFullResult(page);
      expect(api.results).toHaveLength(1);
      expect(api.results[0]).toMatchObject({ surveyId: SURVEY_ID });
    });
  });

  test("Scenario: A person takes the survey in a browser that remembers another person's demographics", async ({
    page,
  }) => {
    await test.step("Given the demographics of an earlier visit are remembered", async () => {
      await openPage(page, QUIZ_PATH);
      await page.evaluate(
        ([key, values]) => localStorage.setItem(key, values),
        [DEMOGRAPHICS_STORAGE_KEY, JSON.stringify(REMEMBERED_DEMOGRAPHICS)],
      );
    });

    await test.step("When they take the survey, they are shown those demographics and asked whether they are right", async () => {
      await answerQuiz(page);
      await takeProbe(page);
      await expect(
        page.getByRole("heading", { name: "Czy to nadal Twoje dane?" }),
      ).toBeVisible();
      await expect(
        page.getByRole("definition").filter({ hasText: "30-39 lat" }),
      ).toBeVisible();
    });

    await test.step("And they say no and fill in the form, which is empty", async () => {
      await getButton(page, "Nie, podam nowe").click();
      await giveDemographics(page, "18-29 lat");
      await passEmailCard(page);
    });

    await test.step("Then the quiz and the survey are stored with the new demographics alone", async () => {
      await expect.poll(() => api.results).toHaveLength(2);

      for (const result of api.results) {
        expect(result).toMatchObject({
          demographics: { age: 103, education: "higher" },
        });
      }
    });
  });

  test("Scenario: A person passes the survey", async ({ page }) => {
    await test.step("Given a user was offered the survey", async () => {
      await answerQuiz(page);
    });

    await test.step("When they go to the result instead", async () => {
      await getButton(page, "Pomiń").click();
      await expect(
        page.getByRole("heading", { name: "Twoja tożsamość" }),
      ).toBeVisible();
    });

    await test.step("Then the demographics can be skipped, as in any quiz, and only the quiz is sent", async () => {
      await getButton(page, "Pomiń").click();
      await passEmailCard(page);
      await openFullResult(page);
      expect(api.results).toHaveLength(1);
      expect(api.results[0]).toMatchObject({ surveyId: SURVEY_ID });
    });
  });
});
