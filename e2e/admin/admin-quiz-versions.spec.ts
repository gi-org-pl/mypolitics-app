import { expect, type Page, type Route, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { ADMIN_SURVEYS, mockAdminApi } from "./mockAdminApi";
import { mockAdminQuizApi, REVIEWED_QUIZ } from "./mockAdminQuizApi";

startWithDecidedConsent();

const [WAITING, , PUBLISHED] = ADMIN_SURVEYS;
const PROJECT_ID = "3f0c9a51-7d2e-4b86-9c14-5e8a6b0d2f71";

const answer = (route: Route, body: unknown) =>
  route.fulfill({
    status: 200,
    headers: {
      "access-control-allow-origin": route.request().headers().origin ?? "*",
      "access-control-allow-credentials": "true",
    },
    contentType: "application/json",
    body: JSON.stringify(body),
  });

// A new version that waits for a review and the live one it was made from.
const mockNewVersion = async (page: Page) => {
  await mockAdminApi(page);

  for (const { id } of [WAITING, PUBLISHED]) {
    await mockAdminQuizApi(page, id);
    await page.route(
      (url) => url.pathname.endsWith(`/v1/survey/${id}`),
      (route) => answer(route, { id, projectId: PROJECT_ID, ...REVIEWED_QUIZ }),
    );
  }

  await page.route(
    (url) => url.pathname.endsWith(`/v1/project/${PROJECT_ID}/history`),
    (route) =>
      answer(route, {
        data: [
          {
            id: WAITING.id,
            status: "READY_FOR_REVIEW",
            previousVersionId: PUBLISHED.id,
            createdAt: "2026-12-27T10:00:00.000Z",
          },
          {
            id: PUBLISHED.id,
            status: "PUBLISHED",
            previousVersionId: null,
            createdAt: "2026-11-03T10:00:00.000Z",
          },
        ],
        meta: { page: 1, pageSize: 100, totalCount: 2, totalPages: 1 },
      }),
  );
};

test.describe("Feature: The versions of a quiz", () => {
  test("Scenario: A reviewer goes from a new version to the live one", async ({
    page,
  }) => {
    await test.step("Given a new version that waits for a review", async () => {
      await mockNewVersion(page);
      await page.goto(`/admin/quizzes/${WAITING.id}`);
    });

    await test.step("When they open the versions", async () => {
      await page.getByRole("button", { name: "Wersja 2 z 2" }).click();
    });

    await test.step("Then the live one is named", async () => {
      await expect(
        page.getByRole("menuitem", { name: /Wersja 1.*Aktualna/ }),
      ).toBeVisible();
    });

    await test.step("When they choose it", async () => {
      await page.getByRole("menuitem", { name: /Wersja 1/ }).click();
    });

    await test.step("Then they are on its review", async () => {
      await expect(page).toHaveURL(
        new RegExp(`/admin/quizzes/${PUBLISHED.id}$`),
      );
      await expect(
        page.getByRole("button", { name: "Wersja 1 z 2" }),
      ).toBeVisible();
    });
  });

  test("Scenario: A reviewer sees how much all the versions are solved", async ({
    page,
  }) => {
    await test.step("Given a new version nobody solved and a live one that is solved", async () => {
      await mockNewVersion(page);
      await page.route("**/v1/survey/stats/daily", (route) =>
        answer(route, {
          to: "2026-12-30T10:00:00.000Z",
          series: [
            {
              projectId: PROJECT_ID,
              type: "COMMUNITY",
              counts: Array(90).fill(2),
            },
            { projectId: null, type: "OFFICIAL", counts: Array(90).fill(5) },
          ],
        }),
      );
      await page.route(`**/v1/survey/${WAITING.id}/stats`, (route) =>
        answer(route, { total: 0 }),
      );
      await page.route(`**/v1/survey/${PUBLISHED.id}/stats`, (route) =>
        answer(route, { total: 640 }),
      );
      await page.goto(`/admin/quizzes/${WAITING.id}`);
    });

    await test.step("When they open the statistics", async () => {
      await page
        .getByRole("tablist", { name: "Części quizu" })
        .getByRole("tab", { name: "Statystyki" })
        .click();
    });

    await test.step("Then they see the solves of all time and the days of this quiz only", async () => {
      const panel = page.getByRole("tabpanel", { name: "Statystyki" });

      await expect(page).toHaveURL(/\?view=statistics$/);
      await expect(panel.getByText("640")).toBeVisible();
      await expect(
        panel.getByRole("region", { name: "Dzień po dniu" }),
      ).toContainText("90 dni 180");
    });
  });
});
