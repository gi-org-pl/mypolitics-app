import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockSurveyApi } from "../survey/mockSurveyApi";
import { openFullResult } from "../survey/openFullResult";
import { mockResultRead, mockResultsApi } from "./mockResultsApi";
import {
  createFriendResultResponse,
  createResultResponse,
  FRIEND_RESULT_ID,
  LEADER_NAME,
  PARTIAL_IDENTITY_NAME,
  RESULT_ID,
  RESULT_QUESTIONS,
  resultSectionsFixture,
  resultSurveyFixture,
} from "./result.fixture";
import { startWithOwnResult } from "./startWithOwnResult";

startWithDecidedConsent();

const RESULT_PATH = `/results/${RESULT_ID}`;
const QUIZ_PATH = "/surveys/qt-2025";

// The taker's answers, when they are counted, give every point there is to
// the identity only the first question lists. The result the API holds in
// these tests names another leader, so the two can be told apart on screen.
const COUNTED = { leader: PARTIAL_IDENTITY_NAME, match: "100% pewności" };
const FROM_API = { leader: LEADER_NAME, match: "90% pewności" };

// The reads of a result just stored, a second apart, before it is counted in
// the app.
const RESULT_WAIT_TRIES = 10;
const WAIT_TIMEOUT_MS = 20_000;

const getButton = (page: Page, name: string) =>
  page.getByRole("main").getByRole("button", { name, exact: true });

const getModule = (page: Page, name: string) =>
  page.getByRole("main").getByRole("region", { name, exact: true });

const expectResult = async (
  page: Page,
  { leader, match }: { leader: string; match: string },
) => {
  await expect(
    page.getByRole("heading", { level: 1, name: leader, exact: true }),
  ).toBeVisible();
  await expect(page.getByText(match)).toBeVisible();
  await expect(getModule(page, "Ideologie")).toBeVisible();
  await expect(getModule(page, "Tożsamość")).toBeVisible();
  await expect(page.getByRole("main").getByRole("alert")).toHaveCount(0);
};

const getResultReads = (requests: string[], resultId: string) =>
  requests.filter((address) => address.endsWith(`/v1/result/${resultId}`));

// A result the API stored and did not calculate.
const toStored = (
  response: ReturnType<typeof createResultResponse>,
  createdAt = response.createdAt,
) => ({ ...response, results: null, calculatedAt: null, createdAt });

const answer = async (
  page: Page,
  question: (typeof RESULT_QUESTIONS)[number],
  text: string,
) => {
  const answers = page.getByRole("group", { name: question.text });

  await expect(answers).toBeVisible();
  await answers.getByRole("button", { name: text, exact: true }).click();
};

test.describe("Feature: A result the API stored and did not calculate", () => {
  test("Scenario: Somebody opens the link to a result stored long ago", async ({
    page,
  }) => {
    const api = await mockResultsApi(page);

    await test.step("Given a result that was stored long ago and never calculated", async () => {
      await mockResultRead(
        page,
        (resultId) => toStored(createResultResponse(resultId)),
        api,
      );
    });

    await test.step("When somebody opens its address", async () => {
      await openPage(page, RESULT_PATH);
    });

    await test.step("Then they see the result, counted from its answers", async () => {
      await expectResult(page, COUNTED);
    });

    await test.step("And it was not waited for: it was read once", async () => {
      expect(getResultReads(api.requests, RESULT_ID)).toHaveLength(1);
    });
  });

  test("Scenario: Somebody opens the link to a result just stored, and the API calculates it", async ({
    page,
  }) => {
    const api = await mockResultsApi(page);
    let createdAt = "";
    let isCalculated = false;

    await test.step("Given a result stored a moment ago and not calculated yet", async () => {
      await mockResultRead(
        page,
        (resultId) => {
          const response = createResultResponse(resultId);

          // Its first read is the moment it was stored.
          createdAt ||= new Date().toISOString();

          return isCalculated ? response : toStored(response, createdAt);
        },
        api,
      );
    });

    await test.step("When somebody opens its address", async () => {
      await openPage(page, RESULT_PATH);
    });

    await test.step("Then they see that it is loading, while it is read again", async () => {
      await expect
        .poll(() => getResultReads(api.requests, RESULT_ID).length)
        .toBeGreaterThan(1);
      await expect(page.getByRole("main").getByRole("status")).toHaveText(
        "Wczytujemy wynik…",
      );
    });

    await test.step("When the API has calculated it", async () => {
      isCalculated = true;
    });

    await test.step("Then they see the API's own result", async () => {
      await expectResult(page, FROM_API);
    });
  });

  test("Scenario: A user compares their result with a friend's, and neither was calculated", async ({
    page,
  }) => {
    const api = await mockResultsApi(page);

    await test.step("Given a user is on their result, and neither theirs nor their friend's was calculated", async () => {
      await mockResultRead(
        page,
        (resultId) =>
          toStored(
            resultId === FRIEND_RESULT_ID
              ? createFriendResultResponse()
              : createResultResponse(resultId),
          ),
        api,
      );
      await startWithOwnResult(page, RESULT_ID);
      await openPage(page, RESULT_PATH);
      await expectResult(page, COUNTED);
    });

    await test.step('When they open "Tryb porównania" and paste the identifier of the friend', async () => {
      await page
        .getByRole("tab", { name: "Tryb porównania", exact: true })
        .click();
      await page
        .getByRole("textbox", {
          name: "Identyfikator wyników znajomego",
          exact: true,
        })
        .fill(FRIEND_RESULT_ID);
    });

    await test.step("Then they see how much the two agree", async () => {
      await expect(
        page
          .getByRole("main")
          .getByRole("region", { name: "Zgodność", exact: true })
          .getByText("Zgadzacie się w 50%", { exact: true }),
      ).toBeVisible();
    });

    await test.step("And the modules carry the marks of the friend, counted from the friend's answers", async () => {
      await expect(
        getModule(page, "Tożsamość")
          .getByRole("img", { name: /porównanie z Znajomy: 50%/ })
          .first(),
      ).toBeVisible();
    });

    await test.step("And the friend's result was read once", async () => {
      expect(getResultReads(api.requests, FRIEND_RESULT_ID)).toHaveLength(1);
    });
  });

  for (const [reply, isWithError] of [
    ["accepts the answers", false],
    ["stores the answers and replies with an error", true],
  ] as const) {
    test(`Scenario: A taker finishes a quiz, the API ${reply} and never calculates the result`, async ({
      page,
    }) => {
      // The scenario waits out every read of the result.
      test.setTimeout(90_000);

      const api = await mockSurveyApi(
        page,
        resultSurveyFixture,
        resultSectionsFixture,
      );
      const reads: string[] = [];

      page.on("request", (request) => {
        if (request.method() === "GET") reads.push(request.url());
      });

      const getSentId = () =>
        (api.results[0] as { sessionId: string } | undefined)?.sessionId ?? "";

      await test.step(`Given an API that ${reply} and does not calculate`, async () => {
        api.setResultCalculated(false);
        api.setStoredWithError(isWithError);
      });

      await test.step("When a user answers the last question and skips the cards after it", async () => {
        const [firstQuestion, lastQuestion] = RESULT_QUESTIONS;

        await openPage(page, QUIZ_PATH);
        await getButton(page, "Pomiń").click();
        await answer(page, firstQuestion, "Zdecydowanie za");
        await answer(page, lastQuestion, "Częściowo za");
        await expect(
          page.getByRole("heading", { name: "Twoja tożsamość" }),
        ).toBeVisible();
        await getButton(page, "Pomiń").click();
        await expect(
          page.getByRole("heading", { name: "Zapisz swoje wyniki!" }),
        ).toBeVisible();
        await getButton(page, "Pomiń").click();
      });

      await test.step("Then the answers are sent once, and the result is waited for", async () => {
        // The last read can fall away when the time is up just before it.
        await expect
          .poll(() => getResultReads(reads, getSentId()).length, {
            timeout: WAIT_TIMEOUT_MS,
          })
          .toBeGreaterThanOrEqual(RESULT_WAIT_TRIES - 2);
        expect(api.calls).toEqual(["result"]);
      });

      await test.step("And they go on from the short card to the full result", async () => {
        await openFullResult(page);
      });

      await test.step("Then they see the result, counted from their answers", async () => {
        await expect(page).toHaveURL(`/results/${getSentId()}`);
        await expectResult(page, COUNTED);
      });
    });
  }
});
