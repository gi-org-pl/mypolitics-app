import { expect, type Page, test } from "@playwright/test";
import { mockAuthApi } from "../account/mockAuthApi";
import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import {
  ANSWER_COUNTS_ADDRESS,
  mockMissingQuiz,
  RESULT_LINK_ADDRESS,
} from "./mockSurveyApi";
import { openFullResult } from "./openFullResult";

startWithDecidedConsent();

// A quiz of the old site that the API does not have: the build the tests run
// against has VITE_QUIZ_MOCKS=true (`playwright.config.ts`), so the app
// answers it in the browser from its upload bundle
// (`src/services/api/temporary-quiz-data/quiz-bundle-eurowyborczy-2024.json`),
// and nothing about it but its slug may be asked of the API.
const QUIZ_SLUG = "eurowyborczy-2024";
const QUIZ_PATH = `/surveys/${QUIZ_SLUG}`;
const QUIZ_NAME =
  "#EuroWyborczy2024. Test poglądów na wybory europarlamentarne";
const CATEGORIES = ["Ustrój", "Energetyka", "Klimat", "Migracja", "Obronność"];
const QUESTION_COUNT = 30;
const STRONGLY_AGREE = "Zdecydowanie za";
// The committee every strongly agreeing answer leads to, as the quiz's
// effects on the old site give it.
const LEADER_NAME = "Lewica";
const API_ADDRESS = "https://api.mypolitics.pl/**";
const RESULT_ADDRESS = /\/results\/[0-9a-f-]{36}$/;

const getButton = (page: Page, name: string) =>
  page.getByRole("main").getByRole("button", { name, exact: true });

const getModule = (page: Page, name: string | RegExp) =>
  page.getByRole("main").getByRole("region", { name, exact: true });

// Every request to the API but the one for the quiz's slug, which finds
// nothing there, is never answered, and no answer counts or result link
// either: the e-mail is skipped and the counts are optional.
const blockApi = async (page: Page): Promise<string[]> => {
  const requests: string[] = [];

  await page.route(API_ADDRESS, (route) => {
    requests.push(route.request().url());

    return route.abort();
  });
  await page.route(`${ANSWER_COUNTS_ADDRESS}**`, (route) => route.abort());
  await page.route(RESULT_LINK_ADDRESS, (route) => route.abort());
  await mockMissingQuiz(page, QUIZ_SLUG);
  // The session is read on every page; the account mock answers it, signed
  // out, and it is not one of the requests the quiz makes.
  await mockAuthApi(page);

  return requests;
};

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

test.describe("Feature: A mocked quiz of the old site", () => {
  // The scenario answers thirty questions and waits out the loader.
  test.describe.configure({ timeout: 120_000 });

  test("Scenario: A taker takes a mocked quiz and reads its result", async ({
    page,
  }) => {
    let apiRequests: string[] = [];

    await test.step("Given the API has no quiz at this address and answers nothing else", async () => {
      apiRequests = await blockApi(page);
    });

    await test.step("When the user opens the address of the European election quiz", async () => {
      await openPage(page, QUIZ_PATH);
    });

    await test.step("Then they see the quiz and its categories to pick", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: QUIZ_NAME, exact: true }),
      ).toBeAttached();
      await expect(
        page.getByRole("main").getByText(QUIZ_NAME, { exact: true }).last(),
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

    await test.step("And nothing else was asked of the API", async () => {
      expect(apiRequests).toEqual([]);
    });
  });
});
