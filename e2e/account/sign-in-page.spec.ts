import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { MOCK_ACCOUNT, MOCK_PASSWORD, mockAuthApi } from "./mockAuthApi";

startWithDecidedConsent();

// The account endpoints of the API are answered by mockAuthApi: Google signs
// in at once and sends the browser back to the home page, as the API does.
test.describe("Feature: The sign-in page", () => {
  test("Scenario: A visitor signs in with Google and goes on to where they came from", async ({
    page,
  }) => {
    await mockAuthApi(page);

    await test.step("Given a signed-out visitor on the sign-in page, sent there from a page", async () => {
      await page.setViewportSize({ width: 360, height: 740 });
      await openPage(page, "/sign-in?next=%2F%3Ffrom%3Dsign-in");
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: "Zaloguj się",
          exact: true,
        }),
      ).toBeVisible();
    });

    await test.step("When they continue with Google", async () => {
      await page.getByRole("button", { name: "Kontynuuj z Google" }).click();
    });

    await test.step("Then they land on the page they came from, signed in, and the sign-in page sends them home", async () => {
      await expect(page).toHaveURL(/\/\?from=sign-in$/);

      await page.goto("/sign-in");
      await expect(page).toHaveURL(/\/$/);
    });
  });

  test("Scenario: A visitor signs in with their e-mail address and password", async ({
    page,
  }) => {
    const api = await mockAuthApi(page);

    await test.step("Given a signed-out visitor on the sign-in page, sent there from a page", async () => {
      await openPage(page, "/sign-in?next=%2Fterms");
    });

    await test.step("When they type a wrong password", async () => {
      await page.getByLabel("E-mail").fill(MOCK_ACCOUNT.email);
      await page.getByLabel("Hasło", { exact: true }).fill("zle-haslo-1234");
      await page.getByRole("button", { name: "Zaloguj się" }).click();
    });

    await test.step("Then the card says the address or the password is wrong", async () => {
      await expect(page.getByRole("alert")).toContainText(
        "Nieprawidłowy e-mail lub hasło",
      );
      expect(api.isSignedIn()).toBe(false);
    });

    await test.step("When they type the right one", async () => {
      await page.getByLabel("Hasło", { exact: true }).fill(MOCK_PASSWORD);
      await page.getByRole("button", { name: "Zaloguj się" }).click();
    });

    await test.step("Then they go on to the page they came from, signed in", async () => {
      await expect(page).toHaveURL(/\/terms$/);
      expect(api.isSignedIn()).toBe(true);
    });
  });

  test("Scenario: Google sends a visitor back after they stopped the sign-in", async ({
    page,
  }) => {
    await mockAuthApi(page);

    await test.step("Given the API sends the visitor to the sign-in page with the code of a stopped sign-in", async () => {
      await openPage(page, "/sign-in#error=google_cancelled");
    });

    await test.step("Then the card says so, and the code leaves the address", async () => {
      await expect(page.getByRole("alert")).toContainText(
        "Logowanie przerwane",
      );
      await expect(page).toHaveURL(/\/sign-in$/);
    });
  });

  test("Scenario: A visitor new to myPolitics confirms the age and the terms after Google", async ({
    page,
  }) => {
    const api = await mockAuthApi(page);

    await test.step("Given the API sends a new Google identity back asking for the declarations", async () => {
      await openPage(page, "/sign-in#error=terms_required");
      await expect(
        page.getByRole("heading", { level: 1, name: "Prawie gotowe" }),
      ).toBeVisible();
    });

    await test.step("When they tick both boxes and press the done button", async () => {
      await page.getByRole("checkbox", { name: /16 lat/ }).click();
      await page.getByRole("checkbox", { name: /Akceptuję/ }).click();
      await page.getByRole("button", { name: "Gotowe" }).click();
    });

    await test.step("Then Google starts again with both, and they come back signed in", async () => {
      await expect(page).toHaveURL(/\/$/);
      const start = new URL(api.googleStarts[0]);
      expect(start.searchParams.get("termsVersion")).toBe("2026-10-01");
      expect(start.searchParams.get("isAtLeast16")).toBe("true");
    });
  });

  test("Scenario: An old link to the sign-in page still works", async ({
    page,
  }) => {
    await mockAuthApi(page);

    await test.step("When a visitor opens /login with a next page", async () => {
      await page.goto("/login?next=%2Fquizzes");
    });

    await test.step("Then they are on /sign-in with the same next page", async () => {
      await expect(page).toHaveURL(/\/sign-in\?next=%2Fquizzes$/);
    });
  });
});
