import { expect, type Page, type Route, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { ADMIN_ACCOUNTS, mockAdminAccountsApi } from "./mockAdminAccountsApi";
import { ADMIN_ACCOUNT, ADMIN_SURVEYS, mockAdminApi } from "./mockAdminApi";
import { mockAdminQuizApi } from "./mockAdminQuizApi";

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

test.describe("Feature: The author of a quiz", () => {
  test("Scenario: An admin hands a quiz back to its creator, then leaves it without an author", async ({
    page,
  }) => {
    let changes: unknown[] = [];

    await test.step("Given an admin on a published quiz they became the author of", async () => {
      await mockAdminApi(page);
      await mockAdminQuizApi(page, PUBLISHED.id);
      await mockAdminAccountsApi(page);
      changes = await mockQuizOwner(page);
      await page.goto(`/admin/quizzes/${PUBLISHED.id}`);
    });

    await test.step("Then the quiz page shows who the author is", async () => {
      await expect(
        page.getByRole("link", { name: ADMIN_ACCOUNT.name, exact: true }),
      ).toHaveAttribute("href", `/admin/accounts/${ADMIN_ACCOUNT.id}`);
    });

    await test.step("When they set its creator as the author, with a reason", async () => {
      await page.getByRole("button", { name: "Ustaw autora" }).click();

      const dialog = page.getByRole("dialog", { name: "Ustaw autora" });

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

    await test.step("Then the creator is the author", async () => {
      await expect(page.getByText("Autor ustawiony.")).toBeVisible();
      await expect(
        page.getByRole("link", { name: CREATOR.name }),
      ).toHaveAttribute("href", `/admin/accounts/${CREATOR.id}`);
    });

    await test.step("When they leave the quiz without an author", async () => {
      await page.getByRole("button", { name: "Ustaw autora" }).click();

      const dialog = page.getByRole("dialog", { name: "Ustaw autora" });

      await dialog.getByRole("button", { name: "Bez autora" }).click();
      await dialog
        .getByRole("textbox", { name: "Powód" })
        .fill("Quiz redakcji.");
      await dialog.getByRole("button", { name: "Ustaw", exact: true }).click();
    });

    await test.step("Then the quiz has no author, and the API got both changes", async () => {
      await expect(page.getByText("Quiz jest teraz bez autora.")).toBeVisible();
      await expect(page.getByText("Bez autora", { exact: true })).toBeVisible();
      expect(changes).toEqual([
        { accountId: CREATOR.id, reason: "Zwrot autorce po nowej wersji." },
        { accountId: null, reason: "Quiz redakcji." },
      ]);
    });
  });
});
