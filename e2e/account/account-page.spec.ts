import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { MOCK_ACCOUNT, MOCK_PASSWORD, mockAuthApi } from "./mockAuthApi";

startWithDecidedConsent();

// The person's quizzes, as the API lists them: none yet.
const mockOwnedQuizzes = (page: Page) =>
  page.route("**/v1/account/me/surveys**", (route) =>
    route.fulfill({
      status: 200,
      headers: {
        "access-control-allow-origin": route.request().headers().origin ?? "*",
        "access-control-allow-credentials": "true",
      },
      contentType: "application/json",
      body: JSON.stringify([]),
    }),
  );

// The account endpoints of the API are answered by mockAuthApi.
test.describe("Feature: The account page", () => {
  test("Scenario: A visitor is asked to sign in first and comes back to their account", async ({
    page,
  }) => {
    await mockAuthApi(page);
    await mockOwnedQuizzes(page);

    await test.step("Given a signed-out visitor", async () => {
      await page.setViewportSize({ width: 360, height: 740 });
    });

    await test.step("When they open /account", async () => {
      await openPage(page, "/account");
    });

    await test.step("Then they are sent to sign in, with the way back", async () => {
      await expect(page).toHaveURL(/\/sign-in\?next=%2Faccount$/);
    });

    await test.step("When they sign in with their address and password", async () => {
      await page.getByLabel("E-mail").fill(MOCK_ACCOUNT.email);
      await page.getByLabel("Hasło", { exact: true }).fill(MOCK_PASSWORD);
      await page.getByRole("button", { name: "Zaloguj się" }).click();
    });

    await test.step("Then their account opens", async () => {
      await expect(page).toHaveURL(/\/account$/);
      await expect(
        page.getByRole("heading", { level: 1, name: "Ala Nowak" }),
      ).toBeVisible();
      await expect(page.getByText("0 quizów")).toBeVisible();
    });
  });

  test("Scenario: A person changes their name and language, then signs out on every device", async ({
    page,
  }) => {
    const header = page.getByRole("banner");
    const api = await mockAuthApi(page, { signedIn: true });
    await mockOwnedQuizzes(page);

    await test.step('Given a signed-in person who opens "Konto" from the account menu', async () => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await openPage(page, "/");
      await header.getByRole("button", { name: "Ala Nowak" }).click();
      await header.getByRole("link", { name: "Konto" }).click();
      await expect(page).toHaveURL(/\/account$/);
    });

    await test.step("When they save a new name with the tick", async () => {
      await page.getByRole("button", { name: "Zmień imię" }).click();
      await page
        .getByRole("textbox", { name: "Imię w wiadomościach" })
        .fill("Alicja");
      await page.getByRole("button", { name: "Zapisz" }).click();
    });

    await test.step("Then the page and the header show it", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: "Alicja" }),
      ).toBeVisible();
      await expect(
        header.getByRole("button", { name: "Alicja" }),
      ).toBeVisible();
    });

    await test.step("When they choose English for the e-mails", async () => {
      // The radio is hidden inside its segment, which is its label: a
      // person clicks the code the segment shows.
      await page
        .getByRole("radiogroup", { name: "Język wiadomości" })
        .getByText("EN", { exact: true })
        .click();
    });

    await test.step("Then the language is saved", async () => {
      await expect(
        page.getByRole("radio", { name: "angielski" }),
      ).toBeChecked();
      await expect
        .poll(() => api.changes)
        .toEqual([{ name: "Alicja" }, { language: "en" }]);
    });

    await test.step("When they sign out on every device and confirm", async () => {
      await page
        .getByRole("button", { name: "Wyloguj ze wszystkich urządzeń" })
        .click();
      await page
        .getByRole("dialog")
        .getByRole("button", { name: "Wyloguj wszędzie" })
        .click();
    });

    await test.step('Then they are signed out and the header offers "Zaloguj się"', async () => {
      await expect(page).toHaveURL(/\/sign-in\?next=%2Faccount$/);
      await expect(
        header.getByRole("link", { name: "Zaloguj się" }),
      ).toBeVisible();
      expect(api.isSignedIn()).toBe(false);
    });
  });
});
