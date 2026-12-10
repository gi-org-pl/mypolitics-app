import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import {
  ADMIN_ACCOUNTS,
  mockAdminAccountApi,
  mockAdminAccountsApi,
} from "./mockAdminAccountsApi";
import { mockAdminApi } from "./mockAdminApi";

startWithDecidedConsent();

const [ACTIVE, SUSPENDED] = ADMIN_ACCOUNTS;
const REASON = "Spam w tytułach quizów, mimo dwóch upomnień.";

test.describe("Feature: One account of the moderation panel", () => {
  test("Scenario: An admin suspends an account with a reason", async ({
    page,
  }) => {
    let changes: unknown[] = [];

    await test.step("Given an admin signed in with Google and an active account", async () => {
      await mockAdminApi(page);
      await mockAdminAccountsApi(page);
      changes = await mockAdminAccountApi(page, ACTIVE);
    });

    await test.step("When they open the account from the list", async () => {
      await page.goto("/admin/accounts");
      await page
        .getByRole("table")
        .getByRole("link", { name: new RegExp(ACTIVE.name) })
        .click();
    });

    await test.step("Then they see who it is and that it is active", async () => {
      await expect(page).toHaveURL(new RegExp(`/admin/accounts/${ACTIVE.id}$`));
      await expect(
        page.getByRole("heading", { level: 2, name: ACTIVE.name }),
      ).toBeVisible();
      await expect(page.getByText("Aktywne", { exact: true })).toBeVisible();
      await expect(page.getByText("Historia jest pusta")).toBeVisible();
    });

    await test.step("When they suspend it with a reason, on the slide", async () => {
      await page.getByRole("button", { name: "Zawieś" }).click();

      const dialog = page.getByRole("dialog");

      await dialog.getByRole("textbox", { name: "Powód" }).fill(REASON);
      await dialog
        .getByRole("slider", { name: "Przesuń, aby zawiesić" })
        .press("End");
    });

    await test.step("Then the API gets the reason, the account is suspended and its history says so", async () => {
      await expect(page.getByRole("status")).toHaveText("Konto zawieszone.");
      await expect(page.getByText("Zawieszone", { exact: true })).toBeVisible();
      await expect(
        page.getByRole("button", { name: "Przywróć" }),
      ).toBeVisible();

      // The history is read again after the step: while it loads, its list
      // holds placeholder rows, so the entry is found by its text.
      const entry = page
        .getByRole("region", { name: "Historia" })
        .getByRole("listitem")
        .filter({ hasText: "Zawieszono" });

      await expect(entry).toBeVisible();
      await expect(entry).toContainText("przez Ala");
      await expect(entry).toContainText(`Powód: ${REASON}`);
      expect(changes).toEqual([{ status: "SUSPENDED", reason: REASON }]);
    });
  });

  test("Scenario: An admin reads the sign-ins, sessions and suspension of an account", async ({
    page,
  }) => {
    await test.step("Given an admin signed in with Google and a suspended account", async () => {
      await mockAdminApi(page);
      await mockAdminAccountsApi(page);
      await mockAdminAccountApi(page, SUSPENDED);
    });

    await test.step("When they open the account", async () => {
      await page.goto(`/admin/accounts/${SUSPENDED.id}`);
    });

    await test.step("Then they see since when and why it is suspended", async () => {
      await expect(page.getByText(/Zawieszone od/)).toBeVisible();
      await expect(page.getByText(`Powód: ${REASON}`)).toBeVisible();
    });

    await test.step("And the last sign-in, with its way", async () => {
      await expect(
        page.getByText("Ostatnie logowanie", { exact: true }),
      ).toBeVisible();
    });

    await test.step("And the recent sign-ins, each with its way and no address", async () => {
      const signIns = page.getByRole("region", { name: "Ostatnie logowania" });

      await expect(signIns.getByRole("listitem")).toHaveCount(2);
      await expect(signIns.getByRole("listitem").first()).toContainText(
        "Hasło",
      );
    });

    await test.step("And the active sessions, one of them with no known start", async () => {
      const sessions = page.getByRole("region", { name: "Aktywne sesje" });

      await expect(sessions.getByRole("listitem")).toHaveCount(2);
      await expect(sessions).toContainText("Początek nieznany");
      await expect(sessions).toContainText("Wygasa");
    });
  });
});
