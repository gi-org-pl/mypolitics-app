import { expect, type Page, test } from "@playwright/test";
import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockEuropeanElectionApi } from "./mockEuropeanElectionApi";
import type { SurveyApiMock } from "./mockSurveyApi";
import { openFullResult } from "./openFullResult";
import { EUROPEAN_ELECTION_SLUG } from "./survey-european-election.fixture";

startWithDecidedConsent();

// The debug panel fills the quiz as one of its committees, and the normal end
// of the quiz hands the answers in.
const QUIZ_PATH = `/surveys/${EUROPEAN_ELECTION_SLUG}?debug`;
const COMMITTEE = "Trzecia Droga";
const RESULT_ADDRESS = /\/results\/[0-9a-f-]{36}$/;

const getButton = (page: Page, name: string) =>
  page.getByRole("main").getByRole("button", { name, exact: true });

const getPanel = (page: Page) =>
  page.getByRole("complementary", { name: "Panel debugowania" });

const getBadgeButton = (page: Page) =>
  page.getByRole("button", { name: "Wyłącz tryb debugowania" });

test.describe("Feature: The debug mode of a quiz", () => {
  test.describe.configure({ timeout: 90_000 });

  test("Scenario: A developer fills a quiz as a committee and finishes it", async ({
    page,
  }) => {
    let api: SurveyApiMock;

    await test.step("Given the API has the European election quiz", async () => {
      api = await mockEuropeanElectionApi(page);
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

    await test.step("And one result was sent", async () => {
      expect(api.results).toHaveLength(1);
    });
  });
});
