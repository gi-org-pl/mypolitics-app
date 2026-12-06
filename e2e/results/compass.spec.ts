import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { CORS_HEADERS } from "../survey/mockSurveyApi";
import {
  COMPASS_MAP_DESCRIPTION,
  COMPASS_RESULT_ID,
  compassSectionsFixture,
  compassSurveyFixture,
  createCompassResultResponse,
} from "./compass-result.fixture";
import { mockResultRead, mockResultsApi } from "./mockResultsApi";

startWithDecidedConsent();

const COMPASS_PATH = `/results/${COMPASS_RESULT_ID}`;
const NARROW_VIEWPORT = { width: 360, height: 800 };
const SURVEY_ADDRESS = "**/v1/survey/**";
// The result sections are asked of an address under the quiz's; they are
// left to the route of `mockResultsApi`.
const SECTIONS_PATH = "/result-sections";

// The API of the result screen, with the quiz that has a compass, its result
// sections and a result of it. Routes registered later are asked first, so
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
  await mockResultRead(page, (resultId) =>
    resultId === COMPASS_RESULT_ID ? createCompassResultResponse() : undefined,
  );
};

const getHowAction = (page: Page) =>
  page.getByRole("main").getByRole("button", {
    name: /^Jak doszedłeś do wyniku/,
  });

test.describe("Feature: How you got your result", () => {
  for (const [name, viewport] of [
    ["desktop", undefined],
    ["phone", NARROW_VIEWPORT],
  ] as const) {
    test(`Scenario: A user opens how their answers built the compass position (${name})`, async ({
      page,
    }) => {
      if (viewport) await page.setViewportSize(viewport);
      await mockCompassApi(page);

      // Given a user on their result, which has a compass
      await openPage(page, COMPASS_PATH);
      await expect(getHowAction(page)).toBeVisible();

      // When they open how they got their result
      await getHowAction(page).click();

      // Then the dialog shows one arrow per category on the map, in order
      const dialog = page.getByRole("dialog", {
        name: "Jak doszedłeś do wyniku",
      });

      await expect(dialog).toBeVisible();
      await expect(
        dialog.getByRole("img", { name: COMPASS_MAP_DESCRIPTION }),
      ).toBeVisible();

      // And the answer that moved them along each axis, under the axis
      await expect(
        dialog.getByRole("heading", { level: 4, name: "Gospodarczo" }),
      ).toBeVisible();
      await expect(
        dialog.getByRole("heading", { level: 4, name: "Światopoglądowo" }),
      ).toBeVisible();
      await expect(dialog.getByRole("listitem")).toHaveCount(2);

      // When they close it
      await dialog.getByRole("button", { name: "Zamknij" }).click();

      // Then the dialog is gone and the focus is back on the action
      await expect(dialog).toBeHidden();
      await expect(getHowAction(page)).toBeFocused();
    });
  }

  test.fixme(
    "Scenario: A result whose answers are spread shows the computed region",
    async ({ page }) => {
      // getCompassRegion (#414) and the drawing of the region (#415) are on
      // main; the result module does not compute the region for the chart
      // yet, so there is nothing to see until that wiring lands.
      await mockCompassApi(page);
      await openPage(page, COMPASS_PATH);

      await expect(page.getByTestId("nolan-chart-region")).toBeVisible();
      await expect(page.getByTestId("nolan-chart-halo")).toHaveCount(0);
    },
  );

  test.fixme(
    "Scenario: The same result opened twice draws the same region",
    async ({ page }) => {
      // As above: waits for the region to be computed in the result module.
      await mockCompassApi(page);
      await openPage(page, COMPASS_PATH);

      const first = await page
        .getByTestId("nolan-chart-region")
        .getAttribute("d");

      await page.reload();

      await expect(page.getByTestId("nolan-chart-region")).toHaveAttribute(
        "d",
        first ?? "",
      );
    },
  );
});
