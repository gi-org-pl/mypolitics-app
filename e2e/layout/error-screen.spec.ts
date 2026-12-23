import { expect, test } from "@playwright/test";

import { mockAuthApi } from "../account/mockAuthApi";
import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";

startWithDecidedConsent();

const EDITOR_PATH = "/editor/new";
const TERMS_DIALOG_NAME = "Zmieniliśmy Regulamin";

// The code of the dialog of changed terms, a part of the app loaded on its
// own once the page is on screen: without it the app cannot go on.
const TERMS_DIALOG_SCRIPT = /\/TermsUpdateDialog[^/]*\.js$/;

test.describe("Feature: The app's own error screen", () => {
  test("Scenario: A part of the app does not load, and the retry brings the app back", async ({
    page,
  }) => {
    const notice = page.getByRole("alert");

    await test.step("Given a signed-in author whose app cannot load the dialog of changed terms", async () => {
      await mockAuthApi(page, { signedIn: true, termsUpToDate: false });
      await page.route(TERMS_DIALOG_SCRIPT, (route) => route.abort());
    });

    await test.step("When they open the editor", async () => {
      await page.goto(EDITOR_PATH);
    });

    await test.step("Then the notice stands in place of the app and shows nothing of the error", async () => {
      await expect(notice).toBeVisible();
      await expect(
        notice.getByRole("heading", { name: "Coś poszło nie tak" }),
      ).toBeVisible();
      await expect(page.locator("pre")).toHaveCount(0);
      await expect(page.locator("body")).not.toContainText("TermsUpdateDialog");
    });

    await test.step("When the script loads again and they retry", async () => {
      await page.unroute(TERMS_DIALOG_SCRIPT);
      await notice.getByRole("button", { name: "Spróbuj ponownie" }).click();
    });

    await test.step("Then the page is back, with the dialog", async () => {
      await expect(
        page.getByRole("dialog", { name: TERMS_DIALOG_NAME }),
      ).toBeVisible();
      await expect(page).toHaveURL(EDITOR_PATH);
      await expect(notice).toHaveCount(0);
    });
  });

  test("Scenario: The way home from the error screen", async ({ page }) => {
    await test.step("Given an author at the error screen", async () => {
      await mockAuthApi(page, { signedIn: true, termsUpToDate: false });
      await page.route(TERMS_DIALOG_SCRIPT, (route) => route.abort());
      await page.goto(EDITOR_PATH);
    });

    await test.step("When they press the link home", async () => {
      await page
        .getByRole("alert")
        .getByRole("link", { name: "Strona główna" })
        .click();
    });

    await test.step("Then the home page opens, with its header", async () => {
      await expect(page).toHaveURL("/");
      await expect(page.getByRole("banner")).toBeVisible();
      await expect(page.getByRole("alert")).toHaveCount(0);
    });
  });
});
