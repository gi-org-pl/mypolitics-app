import { expect, type Page, test } from "@playwright/test";
import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockEuropeanElectionApi } from "./mockEuropeanElectionApi";
import type { SurveyApiMock } from "./mockSurveyApi";
import { openFullResult } from "./openFullResult";
import {
  EUROPEAN_ELECTION_NAME,
  EUROPEAN_ELECTION_SLUG,
} from "./survey-european-election.fixture";

startWithDecidedConsent();

// A whole quiz, found by its slug and scored by its answers.
const QUIZ_PATH = `/surveys/${EUROPEAN_ELECTION_SLUG}`;
const CATEGORIES = ["Ustrój", "Energetyka", "Klimat", "Migracja", "Obronność"];
const QUESTION_COUNT = 30;
const STRONGLY_AGREE = "Zdecydowanie za";
// The committee every strongly agreeing answer leads to.
const LEADER_NAME = "Lewica";
const RESULT_ADDRESS = /\/results\/[0-9a-f-]{36}$/;

const getButton = (page: Page, name: string) =>
  page.getByRole("main").getByRole("button", { name, exact: true });

const getModule = (page: Page, name: string | RegExp) =>
  page.getByRole("main").getByRole("region", { name, exact: true });

// Answers every question with the strongest agreement, in the order the quiz
// asks them, and turns the checkpoints off at the first one that appears. A
// question is answered once its statement has left the screen.
const answerEveryQuestion = async (page: Page) => {
  const answers = page
    .getByRole("main")
    .getByRole("group")
    .filter({
      has: page.getByRole("button", { name: STRONGLY_AGREE, exact: true }),
    });
  const turnOff = getButton(page, "Wyłącz checkpointy");
  const asked: string[] = [];

  while (asked.length < QUESTION_COUNT) {
    await expect(answers.or(turnOff).first()).toBeVisible();

    if (await turnOff.isVisible()) {
      await turnOff.click();
      await expect(turnOff).toHaveCount(0);
      continue;
    }

    const statement = (await answers.first().getAttribute("aria-label")) ?? "";

    expect(asked).not.toContain(statement);
    await answers
      .first()
      .getByRole("button", { name: STRONGLY_AGREE, exact: true })
      .click();
    asked.push(statement);
    await expect(
      page.getByRole("group", { name: statement, exact: true }),
    ).toHaveCount(0);
  }
};

const expectResult = async (page: Page) => {
  await expect(
    page.getByRole("heading", { level: 1, name: LEADER_NAME, exact: true }),
  ).toBeVisible();

  for (const name of [
    "Komitety wyborcze",
    "Ideologie",
    /^(Federalizm|Eurosceptycyzm)/,
  ]) {
    await expect(getModule(page, name)).toBeVisible();
  }

  await expect(
    getModule(page, "Komitety wyborcze").getByText(LEADER_NAME, {
      exact: true,
    }),
  ).toBeVisible();

  // The ideologies are drawn with icons of the app's set, written into the
  // address, not with the old site's pictures (#775).
  const ideologies = getModule(page, "Ideologie");

  await expect(
    ideologies.locator('img[src^="data:image/svg+xml"]').first(),
  ).toBeVisible();
  await expect(ideologies.locator('img[src^="http"]')).toHaveCount(0);
};

test.describe("Feature: A whole quiz", () => {
  // The scenario answers thirty questions and waits out the loader.
  test.describe.configure({ timeout: 120_000 });

  test("Scenario: A taker takes a quiz from its address to its result", async ({
    page,
  }) => {
    let api: SurveyApiMock;

    await test.step("Given the API has the European election quiz", async () => {
      api = await mockEuropeanElectionApi(page);
    });

    await test.step("When the user opens the address of the European election quiz", async () => {
      await openPage(page, QUIZ_PATH);
    });

    await test.step("Then they see the quiz and its categories to pick", async () => {
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: EUROPEAN_ELECTION_NAME,
          exact: true,
        }),
      ).toBeAttached();
      await expect(
        page
          .getByRole("main")
          .getByText(EUROPEAN_ELECTION_NAME, { exact: true })
          .last(),
      ).toBeVisible();

      for (const category of CATEGORIES) {
        await expect(getButton(page, category)).toBeVisible();
      }
    });

    await test.step(`When they skip the categories and answer every question "${STRONGLY_AGREE}"`, async () => {
      await getButton(page, "Pomiń").click();
      await answerEveryQuestion(page);
    });

    await test.step("And they skip the demographics and the e-mail", async () => {
      await expect(
        page.getByRole("heading", { name: "Twoja tożsamość" }),
      ).toBeVisible();
      await getButton(page, "Pomiń").click();
      await expect(
        page.getByRole("heading", { name: "Zapisz swoje wyniki!" }),
      ).toBeVisible();
      await getButton(page, "Pomiń").click();
    });

    await test.step("Then the short card of their result opens, and leads to the full one", async () => {
      await openFullResult(page);
    });

    await test.step(`And they land on their result, led by "${LEADER_NAME}", with the committees, the ideologies drawn as icons and the axis`, async () => {
      await expect(page).toHaveURL(RESULT_ADDRESS);
      await expectResult(page);
    });

    await test.step("When they reload the result", async () => {
      await page.reload();
    });

    await test.step("Then they see the same result", async () => {
      await expectResult(page);
    });

    await test.step("And one result was sent, with every answer", async () => {
      expect(api.results).toHaveLength(1);
      expect((api.results[0] as { answers: unknown[] }).answers).toHaveLength(
        QUESTION_COUNT,
      );
    });
  });
});
