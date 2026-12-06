import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { mockAdminApi, mockAdminGoogleSignIn } from "./mockAdminApi";

startWithDecidedConsent();

test.describe("Feature: Google sign-in of an admin in the moderation panel", () => {
  test("Scenario: An admin signed in with a password comes back to the panel after Google", async ({
    page,
  }) => {
    await test.step("Given an admin signed in with a password", async () => {
      await mockAdminApi(page);
      await mockAdminGoogleSignIn(page);
    });

    await test.step("When they open the published quizzes of the panel", async () => {
      await page.goto("/admin/quizzes?status=approved");
    });

    await test.step("Then the panel asks for Google first", async () => {
      await expect(
        page.getByRole("heading", { name: "Zaloguj się przez Google" }),
      ).toBeVisible();
    });

    await test.step("When they continue with Google", async () => {
      await page.getByRole("button", { name: "Kontynuuj z Google" }).click();
    });

    await test.step("Then they are back on the same page of the panel", async () => {
      await expect(page).toHaveURL(/\/admin\/quizzes\?status=approved$/);
      await expect(
        page.getByRole("heading", { level: 1, name: "Moderacja" }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: /Kompas wartości 2026/ }),
      ).toBeVisible();
    });
  });
});
