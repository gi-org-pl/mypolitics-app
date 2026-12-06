import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockAuthApi } from "./mockAuthApi";

startWithDecidedConsent();

// The account endpoints of the API are answered by mockAuthApi: Google signs
// in at once and sends the browser back to the home page.
test.describe("Feature: The sign-in page", () => {
  test("Scenario: A visitor signs in with Google on the sign-in page", async ({
    page,
  }) => {
    await mockAuthApi(page);

    await test.step("Given a signed-out visitor on the sign-in page", async () => {
      await page.setViewportSize({ width: 360, height: 740 });
      await openPage(page, "/login");
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: "Zaloguj się lub załóż konto",
        }),
      ).toBeVisible();
    });

    await test.step("When they continue with Google", async () => {
      await page.getByRole("button", { name: "Kontynuuj z Google" }).click();
    });

    await test.step("Then they are back on the home page, signed in, and the sign-in page sends them home", async () => {
      await expect(page).toHaveURL(/\/$/);

      await page.goto("/login");
      await expect(page).toHaveURL(/\/$/);
    });
  });
});
