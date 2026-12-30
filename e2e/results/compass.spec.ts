import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { expectFocusInside } from "../layout/expectFocusInside";
import { openPage } from "../layout/openPage";
import { CORS_HEADERS } from "../survey/mockSurveyApi";
import { SURVEY_ID } from "../survey/survey.fixture";
import {
  COMPASS_MAP_DESCRIPTION,
  COMPASS_RESULT_ID,
  compassSectionsFixture,
  compassSurveyFixture,
  createCompassResultResponse,
  createSpreadResultResponse,
  SPREAD_RESULT_ID,
} from "./compass-result.fixture";
import { mockResultRead, mockResultsApi } from "./mockResultsApi";

startWithDecidedConsent();

const COMPASS_PATH = `/results/${COMPASS_RESULT_ID}`;
const SPREAD_PATH = `/results/${SPREAD_RESULT_ID}`;
const NARROW_VIEWPORT = { width: 360, height: 800 };
const SURVEY_ADDRESS = "**/v1/survey/**";
// The result sections are asked of an address under the quiz's; they are
// left to the route of `mockResultsApi`.
const SECTIONS_PATH = "/result-sections";

// The API of the result screen, with the quiz that has a compass, its result
// sections and two results of it. Routes registered later are asked first, so
// these answer before the ones of `mockResultsApi`.
const mockCompassApi = async (page: Page) => {
  await mockResultsApi(page, { sections: compassSectionsFixture });
  await page.route(SURVEY_ADDRESS, (route) => {
    const request = route.request();

    if (request.url().includes(SECTIONS_PATH)) return route.fallback();

    return request.method() === "OPTIONS"
      ? route.fulfill({ status: 204, headers: CORS_HEADERS })
      : route.fulfill({ json: compassSurveyFixture, headers: CORS_HEADERS });
  });
  await mockResultRead(page, (resultId) => {
    if (resultId === COMPASS_RESULT_ID) return createCompassResultResponse();
    if (resultId === SPREAD_RESULT_ID) return createSpreadResultResponse();

    return undefined;
  });
};

// This browser handed the result in, so it is the person's own.
const rememberAsOwn = (page: Page) =>
  page.addInitScript(
    ([key, value]) => localStorage.setItem(key, value),
    [
      "mypolitics:own-results",
      JSON.stringify([{ surveyId: SURVEY_ID, resultId: COMPASS_RESULT_ID }]),
    ],
  );

// The card of the compass has no name of its own here: it is the one whose
// axes can be opened.
const getInfoAction = (page: Page) =>
  page
    .getByRole("main")
    .locator("section")
    .filter({ has: page.getByRole("button", { name: "Pokaż osie" }) })
    .last()
    .getByRole("button", { name: /^Informacje/ });

// A compass takes no title from its author, so its dialog has the general one.
const getInfoDialog = (page: Page) =>
  page.getByRole("dialog", { name: "Informacje", exact: true });

test.describe("Feature: How you got your place on the compass", () => {
  for (const [name, viewport] of [
    ["desktop", undefined],
    ["phone", NARROW_VIEWPORT],
  ] as const) {
    test(`Scenario: A user opens how their answers built the compass position (${name})`, async ({
      page,
    }) => {
      if (viewport) await page.setViewportSize(viewport);
      await mockCompassApi(page);
      await rememberAsOwn(page);

      // Given a user on their own result, which has a compass
      await openPage(page, COMPASS_PATH);

      // When they open its information
      await getInfoAction(page).click();

      // Then the dialog shows one arrow per category on the map, in order
      const dialog = getInfoDialog(page);
      const answers = dialog.getByRole("listitem");

      await expect(
        dialog.getByRole("img", { name: COMPASS_MAP_DESCRIPTION }),
      ).toBeVisible();

      // And every answer that moved the point
      await expect(
        dialog.getByRole("heading", { level: 3, name: /^W stronę wyniku/ }),
      ).toBeVisible();
      await expect(answers).toHaveCount(6);

      // When they pick a category
      await dialog
        .getByRole("button", { name: "Gospodarka", exact: true })
        .click();

      // Then it says how that category moved the point, with its answers alone
      await expect(dialog.getByRole("status")).toContainText(
        "Pytania z tej kategorii przesunęły punkt wyraźnie w lewo.",
      );
      await expect(answers).toHaveCount(3);

      // When they close it
      await dialog.getByRole("button", { name: "Zamknij okno" }).click();

      // Then the dialog is gone and the focus is back on the action
      await expect(dialog).toBeHidden();
      await expect(getInfoAction(page)).toBeFocused();
    });
  }

  test("Scenario: A user opens the compass of somebody else", async ({
    page,
  }) => {
    await mockCompassApi(page);

    // Given a result this browser did not hand in
    await openPage(page, COMPASS_PATH);

    // When the user opens the information of its compass
    await getInfoAction(page).click();

    // Then it shows the way of the point, and no answer
    const dialog = getInfoDialog(page);

    await expect(
      dialog.getByRole("img", { name: COMPASS_MAP_DESCRIPTION }),
    ).toBeVisible();
    await expect(dialog.getByRole("listitem")).toHaveCount(0);
  });

  test("Scenario: A result whose answers are spread shows its region", async ({
    page,
  }) => {
    await mockCompassApi(page);

    // Given a result whose answers pull both ways on both axes
    // When the user opens it
    await openPage(page, SPREAD_PATH);

    // Then the compass draws the region of the position in place of the halo
    await expect(page.getByTestId("nolan-chart-region")).toBeVisible();
    await expect(page.getByTestId("nolan-chart-halo")).toHaveCount(0);
  });

  test("Scenario: The same result opened twice draws the same region", async ({
    page,
  }) => {
    await mockCompassApi(page);

    // Given a result with a region, opened once
    await openPage(page, SPREAD_PATH);

    const region = page.getByTestId("nolan-chart-region");
    const first = await region.getAttribute("d");

    // When the user opens it again
    await page.reload();

    // Then its region has the same shape
    expect(first).toBeTruthy();
    await expect(region).toHaveAttribute("d", first ?? "");
  });

  test("Scenario: A result whose answers agree keeps the halo", async ({
    page,
  }) => {
    await mockCompassApi(page);

    // Given a result whose answers all lean the same way
    // When the user opens it
    await openPage(page, COMPASS_PATH);

    // Then the compass draws the standard halo and no region
    await expect(page.getByTestId("nolan-chart-halo")).toBeVisible();
    await expect(page.getByTestId("nolan-chart-region")).toHaveCount(0);
  });
});

test.describe("Feature: What moves you along an axis of the compass", () => {
  for (const [name, viewport] of [
    ["desktop", undefined],
    ["phone", NARROW_VIEWPORT],
  ] as const) {
    test(`Scenario: A user opens what moves them left on the compass (${name})`, async ({
      page,
    }) => {
      if (viewport) await page.setViewportSize(viewport);
      await mockCompassApi(page);

      const arrow = () =>
        page.getByRole("main").getByRole("button", {
          name: "Co przesuwa Cię w lewo",
        });

      // Given a user on their result, with the axes of the compass open
      await openPage(page, COMPASS_PATH);
      await page
        .getByRole("main")
        .getByRole("button", { name: "Pokaż osie" })
        .click();

      // When they press the arrow at the left end of the economic axis
      await arrow().click();

      // Then a dialog lists what moves them that way, not the card of one orientation
      const dialog = page.getByRole("dialog", {
        name: "Co przesuwa Cię w lewo",
      });

      await expectFocusInside(dialog);
      await expect(dialog.getByText("Interwencjonizm")).toBeVisible();
      await expect(
        page.getByRole("dialog", { name: "Interwencjonizm" }),
      ).toHaveCount(0);

      // When they close it with Escape
      await page.keyboard.press("Escape");

      // Then the dialog is gone and the focus is back on the arrow
      await expect(dialog).toBeHidden();
      await expect(arrow()).toBeFocused();
    });
  }
});
