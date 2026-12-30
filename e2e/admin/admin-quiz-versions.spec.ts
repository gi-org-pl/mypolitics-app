import { expect, type Route, test } from "@playwright/test";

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

test.describe("Feature: The versions of a quiz", () => {
  test("Scenario: A reviewer goes from a new version to the live one", async ({
    page,
  }) => {
    await test.step("Given a new version that waits for a review", async () => {
      await mockAdminApi(page);

      for (const { id } of [WAITING, PUBLISHED]) {
        await mockAdminQuizApi(page, id);
        await page.route(
          (url) => url.pathname.endsWith(`/v1/survey/${id}`),
          (route) =>
            answer(route, { id, projectId: PROJECT_ID, ...REVIEWED_QUIZ }),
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
});
