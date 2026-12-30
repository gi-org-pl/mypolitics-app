import { expect, type Page, type Route, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import {
  ADMIN_ACCOUNT,
  ADMIN_SURVEYS,
  mockAdminApi,
  REVIEWER_ACCOUNT,
} from "./mockAdminApi";

startWithDecidedConsent();

const PUBLISHED = ADMIN_SURVEYS[2];
const PROJECT_ID = "3f0c9a51-7d2e-4b86-9c14-5e8a6b0d2f71";

const answer = (route: Route, body: unknown, status = 200) =>
  route.fulfill({
    status,
    headers: {
      "access-control-allow-origin": route.request().headers().origin ?? "*",
      "access-control-allow-credentials": "true",
    },
    contentType: "application/json",
    body: JSON.stringify(body),
  });

// Two solves of a community quiz on each day, five of an official one that
// the panel does not list.
const mockDailySolves = (page: Page) =>
  page.route("**/v1/survey/stats/daily", (route) =>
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

// The list of every quiz, which names the project of a quiz.
const mockProjects = (page: Page) =>
  page.route("**/v1/survey/all**", (route) =>
    answer(route, [
      { ...PUBLISHED, project: { id: PROJECT_ID, totalSolvedSurveys: 640 } },
    ]),
  );

test.describe("Feature: The statistics of the moderation panel", () => {
  test("Scenario: An admin finds the most solved quiz of a type", async ({
    page,
  }) => {
    await test.step("Given an admin in the panel", async () => {
      await mockAdminApi(page, ADMIN_ACCOUNT);
      await mockProjects(page);
      await mockDailySolves(page);
      await page.goto("/admin/quizzes");
    });

    await test.step("When they open the statistics", async () => {
      await page.getByRole("tab", { name: "Statystyki" }).click();
    });

    await test.step("Then the days count every quiz", async () => {
      await expect(page).toHaveURL(/\/admin\/statistics$/);
      await expect(
        page.getByRole("region", { name: "Dzień po dniu" }),
      ).toContainText("90 dni 630");
    });

    await test.step("When they choose the community quizzes", async () => {
      await page.getByRole("button", { name: "Społecznościowe" }).click();
    });

    await test.step("Then the days count those only, and the ranking opens the quiz", async () => {
      await expect(page).toHaveURL(/\/admin\/statistics\?type=community$/);
      await expect(
        page.getByRole("region", { name: "Dzień po dniu" }),
      ).toContainText("90 dni 180");
      await expect(
        page
          .getByRole("region", { name: "Najczęściej rozwiązywane" })
          .getByRole("link", { name: PUBLISHED.title }),
      ).toHaveAttribute("href", `/admin/quizzes/${PUBLISHED.id}`);
    });
  });

  test("Scenario: A reviewer reads the days without the names of the quizzes", async ({
    page,
  }) => {
    await test.step("Given a reviewer, whom the API refuses the list of every quiz", async () => {
      await mockAdminApi(page, REVIEWER_ACCOUNT);
      await page.route("**/v1/survey/all**", (route) => answer(route, {}, 403));
      await mockDailySolves(page);
    });

    await test.step("When they open the statistics", async () => {
      await page.goto("/admin/statistics");
    });

    await test.step("Then the days are there, and no ranking", async () => {
      await expect(
        page.getByRole("region", { name: "Dzień po dniu" }),
      ).toContainText("90 dni 630");
      await expect(page.getByText("Najczęściej rozwiązywane")).toHaveCount(0);
    });
  });
});
