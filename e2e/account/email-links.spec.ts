import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockAuthApi } from "./mockAuthApi";

startWithDecidedConsent();

// The pages the API's e-mails link to. The account endpoints are answered
// by mockAuthApi: a link with the token "valid-token" works.
test.describe("Feature: The pages of the e-mail links", () => {
  test("Scenario: A visitor who forgot the password sets a new one", async ({
    page,
  }) => {
    const api = await mockAuthApi(page);

    await test.step("Given a signed-out visitor on the sign-in page", async () => {
      await openPage(page, "/sign-in");
    });

    await test.step("When they ask for a new password", async () => {
      await page.getByRole("link", { name: "Nie pamiętasz hasła?" }).click();
      // The sign-in card has an "E-mail" field too: wait for the new page.
      await expect(
        page.getByRole("heading", { level: 1, name: "Nie pamiętasz hasła?" }),
      ).toBeVisible();
      await page.getByLabel("E-mail").fill("ala.nowak@example.com");
      await page.getByRole("button", { name: "Wyślij link" }).click();
    });

    await test.step("Then they are told a message went out", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: "Sprawdź e-mail" }),
      ).toBeVisible();
      expect(api.resetRequests).toEqual(["ala.nowak@example.com"]);
    });

    await test.step("When they open the link of the e-mail and set a password", async () => {
      await page.goto("/password-reset#token=valid-token");
      await page.getByLabel("Nowe hasło").fill("nowe-haslo-12345");
      await page.getByRole("button", { name: "Zapisz hasło" }).click();
    });

    await test.step("Then the password is changed and the token left the address", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: "Hasło zmienione" }),
      ).toBeVisible();
      await expect(page).toHaveURL(/\/password-reset$/);
    });
  });

  test("Scenario: A new account confirms its address", async ({ page }) => {
    await mockAuthApi(page);

    await test.step("Given the link of the confirmation e-mail", async () => {
      await openPage(page, "/account/verify#token=valid-token");
    });

    await test.step("When they set the password", async () => {
      await page.getByLabel("Hasło", { exact: true }).fill("dobre-haslo-123");
      await page.getByRole("button", { name: "Potwierdź adres" }).click();
    });

    await test.step("Then they are welcomed and led to the sign-in", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: "Witamy na pokładzie!" }),
      ).toBeVisible();
      await page.getByRole("link", { name: "Zaloguj się" }).last().click();
      await expect(page).toHaveURL(/\/sign-in$/);
    });
  });
});
