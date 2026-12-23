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

// The debug mode on a quiz of the old site that the API does not have: the
// build the tests run against has VITE_QUIZ_MOCKS=true (`playwright.config.ts`),
// so the app answers the quiz and scores its result in the browser, and
// nothing about it but its slug may be asked of the API. The panel fills the
// quiz as one of its committees, and the normal end of the quiz hands the
// answers in.
const QUIZ_SLUG = "eurowyborczy-2024";
const QUIZ_PATH = `/surveys/${QUIZ_SLUG}?debug`;
const COMMITTEE = "Trzecia Droga";
const API_ADDRESS = "https://api.mypolitics.pl/**";
const RESULT_ADDRESS = /\/results\/[0-9a-f-]{36}$/;

const getButton = (page: Page, name: string) =>
  page.getByRole("main").getByRole("button", { name, exact: true });

const getPanel = (page: Page) =>
  page.getByRole("complementary", { name: "Panel debugowania" });

const getBadgeButton = (page: Page) =>
  page.getByRole("button", { name: "Wyłącz tryb debugowania" });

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

test.describe("Feature: The debug mode of a quiz", () => {
  test.describe.configure({ timeout: 90_000 });

  test("Scenario: A developer fills a quiz as a committee and finishes it", async ({
    page,
  }) => {
    let apiRequests: string[] = [];

    await test.step("Given the API has no quiz at this address and answers nothing else", async () => {
      apiRequests = await blockApi(page);
    });

    await test.step("When the developer opens the quiz with ?debug in the address", async () => {
      await openPage(page, QUIZ_PATH);
    });

    await test.step("Then they see the debug badge and the debug panel with no leader yet", async () => {
      await expect(getBadgeButton(page)).toBeVisible();
      await expect(getPanel(page)).toBeVisible();
      await expect(getPanel(page).getByTestId("debug-leader")).toHaveText(
        "Brak",
      );
    });

    await test.step(`When they fill the quiz as "${COMMITTEE}"`, async () => {
      await getPanel(page)
        .getByRole("button", { name: "Odpowiadaj jako" })
        .click();
      await page
        .getByRole("menuitemradio", { name: COMMITTEE, exact: true })
        .click();
      await getPanel(page)
        .getByRole("button", { name: "Wypełnij do końca" })
        .click();
    });

    await test.step(`Then the panel names "${COMMITTEE}" the leader and the questionnaire moves on to demographics`, async () => {
      await expect(getPanel(page).getByTestId("debug-leader")).toContainText(
        COMMITTEE,
      );
      await expect(
        page.getByRole("heading", { name: "Twoja tożsamość" }),
      ).toBeVisible();
    });

    await test.step("When they skip the demographics and the e-mail", async () => {
      await getButton(page, "Pomiń").click();
      await expect(
        page.getByRole("heading", { name: "Zapisz swoje wyniki!" }),
      ).toBeVisible();
      await getButton(page, "Pomiń").click();
    });

    await test.step("Then the short card of their result opens, and leads to the full one", async () => {
      await openFullResult(page);
    });

    await test.step(`And they land on their result, led by "${COMMITTEE}", still in the debug mode`, async () => {
      await expect(page).toHaveURL(RESULT_ADDRESS);
      await expect(
        page.getByRole("heading", { level: 1, name: COMMITTEE, exact: true }),
      ).toBeVisible();
      await expect(getBadgeButton(page)).toBeVisible();
    });

    await test.step("When they turn the debug mode off", async () => {
      await getBadgeButton(page).click();
    });

    await test.step("Then the badge is gone", async () => {
      await expect(getBadgeButton(page)).toHaveCount(0);
    });

    await test.step("And nothing else was asked of the API", async () => {
      expect(apiRequests).toEqual([]);
    });
  });
});
