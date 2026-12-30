import { expect, type Page, type Route, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { ADMIN_ACCOUNTS, mockAdminAccountsApi } from "./mockAdminAccountsApi";
import {
  ADMIN_ACCOUNT,
  ADMIN_SURVEYS,
  mockAdminApi,
  REVIEWER_ACCOUNT,
} from "./mockAdminApi";
import { mockAdminQuizApi, REVIEWED_QUIZ } from "./mockAdminQuizApi";

startWithDecidedConsent();

const [, , PUBLISHED] = ADMIN_SURVEYS;
const [CREATOR] = ADMIN_ACCOUNTS;

const answer = (route: Route, status: number, body?: unknown) =>
  route.fulfill({
    status,
    headers: {
      "access-control-allow-origin": route.request().headers().origin ?? "*",
      "access-control-allow-credentials": "true",
      "access-control-allow-methods": "GET, PUT, OPTIONS",
      "access-control-allow-headers": "Content-Type",
      "content-type": "application/json",
    },
    body: body === undefined ? "" : JSON.stringify(body),
  });

// The owner of the published quiz, as the API keeps it: first the admin who
// published its new version, then whoever PUT /v1/survey/:id/owner names.
// The accounts are read by id (GET /v1/account/:id). Returns the bodies of
// the owner changes.
const mockQuizOwner = async (page: Page) => {
  const changes: unknown[] = [];
  let owner: string | null = ADMIN_ACCOUNT.id;
  const accounts = [
    { ...ADMIN_ACCOUNT, emailVerified: true, mfaEnabled: false },
    ...ADMIN_ACCOUNTS,
  ];

  await page.route(
    (url) => url.pathname.endsWith(`/v1/survey/${PUBLISHED.id}/review`),
    (route) =>
      answer(route, 200, {
        ...PUBLISHED,
        type: "COMMUNITY",
        isPublic: true,
        tags: [],
        ownerAccountId: owner,
        previousVersionId: null,
        reviewNote: null,
        createdAt: "2026-12-03T10:00:00.000Z",
      }),
  );
  await page.route(
    (url) => url.pathname.endsWith(`/v1/survey/${PUBLISHED.id}/owner`),
    (route) => {
      if (route.request().method() === "OPTIONS") return answer(route, 204);

      const body = route.request().postDataJSON() as { accountId: string };

      changes.push(body);
      owner = body.accountId;

      return answer(route, 200, {
        surveyId: PUBLISHED.id,
        ownerAccountId: owner,
      });
    },
  );
  await page.route(
    (url) => /\/v1\/account\/[\da-f-]{36}$/.test(url.pathname),
    (route) => {
      const id = new URL(route.request().url()).pathname.split("/").at(-1);
      const account = accounts.find((each) => each.id === id);

      return account ? answer(route, 200, account) : answer(route, 404, {});
    },
  );

  return changes;
};

test.describe("Feature: The account of a quiz", () => {
  test("Scenario: An admin hands a quiz back to its creator, then leaves it without an account", async ({
    page,
  }) => {
    let changes: unknown[] = [];

    await test.step("Given an admin on a published quiz that is on their account", async () => {
      await mockAdminApi(page);
      await mockAdminQuizApi(page, PUBLISHED.id);
      await mockAdminAccountsApi(page);
      changes = await mockQuizOwner(page);
      await page.goto(`/admin/quizzes/${PUBLISHED.id}`);
    });

    await test.step("Then the quiz page shows the account", async () => {
      await expect(
        page.getByRole("link", { name: new RegExp(ADMIN_ACCOUNT.email) }),
      ).toHaveAttribute("href", `/admin/accounts/${ADMIN_ACCOUNT.id}`);
    });

    await test.step("When they assign it to its creator, with a reason", async () => {
      await page.getByRole("button", { name: "Zmień konto" }).click();

      const dialog = page.getByRole("dialog", { name: "Przypisz konto" });

      await dialog
        .getByRole("searchbox", { name: "Szukaj po e-mailu lub imieniu" })
        .fill("ala");
      await dialog
        .getByRole("button", { name: new RegExp(CREATOR.name) })
        .click();
      await dialog
        .getByRole("textbox", { name: "Powód" })
        .fill("Zwrot autorce po nowej wersji.");
      await dialog.getByRole("button", { name: "Ustaw", exact: true }).click();
    });

    await test.step("Then the quiz is on the creator's account", async () => {
      await expect(page.getByText("Konto przypisane.")).toBeVisible();
      await expect(
        page.getByRole("link", { name: new RegExp(CREATOR.name) }),
      ).toHaveAttribute("href", `/admin/accounts/${CREATOR.id}`);
    });

    await test.step("When they leave the quiz without an account", async () => {
      await page.getByRole("button", { name: "Zmień konto" }).click();

      const dialog = page.getByRole("dialog", { name: "Przypisz konto" });

      await dialog.getByRole("button", { name: "Bez konta" }).click();
      await dialog
        .getByRole("textbox", { name: "Powód" })
        .fill("Quiz redakcji.");
      await dialog.getByRole("button", { name: "Ustaw", exact: true }).click();
    });

    await test.step("Then the quiz has no account, and the API got both changes", async () => {
      await expect(page.getByText("Quiz jest teraz bez konta.")).toBeVisible();
      await expect(page.getByText("Bez konta", { exact: true })).toBeVisible();
      expect(changes).toEqual([
        { accountId: CREATOR.id, reason: "Zwrot autorce po nowej wersji." },
        { accountId: null, reason: "Quiz redakcji." },
      ]);
    });
  });

  test("Scenario: A reviewer who is not an admin sees the account the API gives them", async ({
    page,
  }) => {
    await test.step("Given a reviewer on a published quiz, whose account the API lets them read", async () => {
      await mockAdminApi(page, REVIEWER_ACCOUNT);
      await mockAdminQuizApi(page, PUBLISHED.id);
      await mockQuizOwner(page);
      await page.goto(`/admin/quizzes/${PUBLISHED.id}`);
    });

    await test.step("Then the account is there to see, not to open or change", async () => {
      const account = page.getByRole("region", { name: "Konto" });

      await expect(account.getByText(ADMIN_ACCOUNT.email)).toBeVisible();
      await expect(account.getByRole("link")).toHaveCount(0);
      await expect(account.getByRole("button")).toHaveCount(0);
    });
  });

  test("Scenario: A reviewer whom the API refuses the account reviews the quiz without it", async ({
    page,
  }) => {
    await test.step("Given a reviewer on a published quiz, whose account the API refuses", async () => {
      await mockAdminApi(page, REVIEWER_ACCOUNT);
      await mockAdminQuizApi(page, PUBLISHED.id);
      await mockQuizOwner(page);
      await page.route(
        (url) => url.pathname.endsWith(`/v1/account/${ADMIN_ACCOUNT.id}`),
        (route) => answer(route, 403, {}),
      );

      const refused = page.waitForResponse(
        (response) =>
          response.url().endsWith(`/v1/account/${ADMIN_ACCOUNT.id}`) &&
          response.status() === 403,
      );

      await page.goto(`/admin/quizzes/${PUBLISHED.id}`);
      await refused;
    });

    await test.step("Then the quiz is there, with no trace of the account", async () => {
      await expect(
        page.getByRole("heading", { level: 2, name: REVIEWED_QUIZ.title }),
      ).toBeVisible();
      await expect(
        page.getByRole("button", { name: "Usuń z publikacji" }),
      ).toBeEnabled();
      await expect(page.getByRole("region", { name: "Konto" })).toHaveCount(0);
      await expect(page.getByRole("alert")).toHaveCount(0);
    });
  });
});
