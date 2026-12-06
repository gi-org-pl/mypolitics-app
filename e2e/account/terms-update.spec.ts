import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockAuthApi } from "./mockAuthApi";

startWithDecidedConsent();

// The account endpoints of the API are answered by mockAuthApi: the account
// accepted terms that are no longer current until it accepts them again.
test.describe("Feature: Changed terms", () => {
  test("Scenario: A signed-in author accepts the changed terms in the editor", async ({
    page,
  }) => {
    await mockAuthApi(page, { signedIn: true, termsUpToDate: false });

    await test.step("Given a signed-in author whose terms changed, in the editor", async () => {
      await openPage(page, "/editor/new");
      await expect(
        page.getByRole("dialog", { name: "Zmieniliśmy Regulamin" }),
      ).toBeVisible();
    });

    await test.step("When they accept the terms", async () => {
      await page.getByRole("button", { name: "Akceptuję" }).click();
    });

    await test.step("Then the dialog goes and the editor is theirs", async () => {
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(page).toHaveURL(/\/editor\/new$/);
    });
  });

  test("Scenario: The changed terms never stop a quiz", async ({ page }) => {
    await mockAuthApi(page, { signedIn: true, termsUpToDate: false });

    await test.step("Given the same author on the home page", async () => {
      await openPage(page, "/");
    });

    await test.step("Then no dialog asks for the terms", async () => {
      await expect(
        page.getByRole("dialog", { name: "Zmieniliśmy Regulamin" }),
      ).toHaveCount(0);
    });
  });
});
