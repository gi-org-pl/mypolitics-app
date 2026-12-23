import { expect, test } from "@playwright/test";

import { mockAdminApi } from "../admin/mockAdminApi";
import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockAuthApi } from "./mockAuthApi";

startWithDecidedConsent();

// The account endpoints of the API are answered by mockAuthApi: Google signs
// in at once and sends the browser back to the home page.
test.describe("Feature: The account in the header", () => {
  test("Scenario: A visitor signs in with Google from the header and signs out", async ({
    page,
  }) => {
    const header = page.getByRole("banner");
    const api = await mockAuthApi(page);

    await test.step("Given a signed-out visitor on the home page", async () => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await openPage(page, "/");
    });

    await test.step('When they press "Zaloguj się" in the header and continue with Google', async () => {
      await header.getByRole("link", { name: "Zaloguj się" }).click();
      await page.getByRole("button", { name: "Kontynuuj z Google" }).click();
    });

    await test.step("Then the API brings them back to the home page and the header shows their name", async () => {
      await expect(page).toHaveURL(/\/$/);
      await expect(
        header.getByRole("button", { name: "Ala Nowak" }),
      ).toBeVisible();
      expect(api.googleStarts).toHaveLength(1);
      expect(new URL(api.googleStarts[0]).searchParams.get("language")).toBe(
        "pl",
      );
    });

    await test.step("When they sign out from the account menu", async () => {
      await header.getByRole("button", { name: "Ala Nowak" }).click();
      await expect(header.getByText("ala.nowak@example.com")).toBeVisible();
      await header.getByRole("button", { name: "Wyloguj się" }).click();
    });

    await test.step('Then the header offers "Zaloguj się" again', async () => {
      await expect(
        header.getByRole("link", { name: "Zaloguj się" }),
      ).toBeVisible();
      expect(api.isSignedIn()).toBe(false);
    });
  });

  test("Scenario: An admin opens the moderation panel from the account menu", async ({
    page,
  }) => {
    const header = page.getByRole("banner");

    await test.step("Given an admin signed in with Google on the home page", async () => {
      await mockAdminApi(page);
      await page.setViewportSize({ width: 1280, height: 900 });
      await openPage(page, "/");
    });

    await test.step('When they open the account menu and choose "Moderacja"', async () => {
      await header.getByRole("button", { name: "Ala" }).click();
      await header.getByRole("link", { name: "Moderacja" }).click();
    });

    await test.step("Then the panel opens on the quizzes to review", async () => {
      await expect(page).toHaveURL(/\/admin\/quizzes$/);
      await expect(
        page.getByRole("heading", { level: 1, name: "Moderacja" }),
      ).toBeVisible();
    });
  });

  test("Scenario: An admin whose session ended opens the moderation panel and is asked to sign in", async ({
    page,
  }) => {
    const header = page.getByRole("banner");

    await test.step("Given an admin on the home page, whose session ended after it opened", async () => {
      await mockAdminApi(page);
      await page.setViewportSize({ width: 1280, height: 900 });
      await openPage(page, "/");
      await expect(header.getByRole("button", { name: "Ala" })).toBeVisible();
      await mockAdminApi(page, null);
    });

    await test.step('When they open the account menu and choose "Moderacja"', async () => {
      await header.getByRole("button", { name: "Ala" }).click();
      await header.getByRole("link", { name: "Moderacja" }).click();
    });

    await test.step("Then the sign-in page asks them to sign in, to come back to the panel after", async () => {
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: "Zaloguj się",
          exact: true,
        }),
      ).toBeVisible();
      await expect(page).toHaveURL(/\/sign-in\?next=%2Fadmin/);
      await expect(
        header.getByRole("link", { name: "Zaloguj się" }),
      ).toBeVisible();
    });
  });
});
