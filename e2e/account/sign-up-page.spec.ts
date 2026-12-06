import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockAuthApi } from "./mockAuthApi";

startWithDecidedConsent();

// The account endpoints of the API are answered by mockAuthApi: a
// registration is accepted, as the API accepts every address it can take.
// The build has no Turnstile key, so the form has no captcha.
test.describe("Feature: The registration page", () => {
  test("Scenario: A visitor creates an account from the sign-in page", async ({
    page,
  }) => {
    const api = await mockAuthApi(page);

    await test.step("Given a signed-out visitor on the sign-in page", async () => {
      await openPage(page, "/sign-in");
    });

    await test.step("When they go to the registration", async () => {
      await page.getByRole("link", { name: "Załóż konto" }).click();
      await expect(
        page.getByRole("heading", { level: 1, name: "Załóż konto" }),
      ).toBeVisible();
    });

    await test.step("And fill it in and send it", async () => {
      await page.getByLabel("Jak mamy się do Ciebie zwracać?").fill("Ala");
      await page.getByLabel("E-mail").fill("ala.nowak@example.com");
      await page.getByLabel("Hasło", { exact: true }).fill("dobre-haslo-123");
      await page.getByRole("checkbox", { name: /16 lat/ }).click();
      await page.getByRole("checkbox", { name: /Akceptuję/ }).click();
      await page.getByRole("button", { name: "Załóż konto" }).click();
    });

    await test.step("Then they are told to check the inbox, and the API got the declarations", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: "Sprawdź e-mail" }),
      ).toBeVisible();
      expect(api.registrations[0]).toMatchObject({
        name: "Ala",
        email: "ala.nowak@example.com",
        termsVersion: "2026-10-01",
        isAtLeast16: true,
      });
    });
  });
});
