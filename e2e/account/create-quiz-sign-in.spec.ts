import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { expectFocusInside } from "../layout/expectFocusInside";
import { openPage } from "../layout/openPage";
import { mockAuthApi } from "./mockAuthApi";

startWithDecidedConsent();

// The account endpoints of the API are answered by mockAuthApi: Google signs
// in at once and sends the browser back to the home page, so the scenario
// opens the landing page again.
const LANDING_PATH = "/create";
const CREATE = "Stwórz quiz";
const NEW_QUIZ_PATH = /\/editor\/new$/;
const DIALOG = "Najpierw zaloguj się";
const LINE = "Quiz zapiszemy na Twoim koncie. Pierwsze logowanie je zakłada.";

// The band's start: the first of the page's two.
const getStart = (page: Page) =>
  page.getByRole("main").getByRole("link", { name: CREATE }).first();

const openCreateDialog = async (page: Page) => {
  await openPage(page, LANDING_PATH);
  await getStart(page).click();

  await expect(page.getByRole("dialog", { name: DIALOG })).toBeVisible();

  // The dialog is named by its heading, which changes with the step.
  return page.getByRole("dialog");
};

test.describe("Feature: Asking for an account before creating a quiz", () => {
  test(`Scenario: A visitor signs in with Google from "${CREATE}"`, async ({
    page,
  }) => {
    await mockAuthApi(page);

    const dialog =
      await test.step("Given a signed-out visitor on the editor's landing page", async () => {
        await page.setViewportSize({ width: 1280, height: 900 });

        return test.step(`When they press "${CREATE}"`, () =>
          openCreateDialog(page));
      });

    await test.step(`Then a dialog says "${DIALOG}" and why`, async () => {
      await expect(dialog).toContainText(LINE);
    });

    await test.step("When they continue with Google", async () => {
      await dialog.getByRole("button", { name: "Kontynuuj z Google" }).click();
    });

    await test.step("Then the API brings them back signed in, and from the landing page the new quiz opens without asking again", async () => {
      await expect(page).toHaveURL(/\/$/);
      await expect(
        page.getByRole("banner").getByRole("button", { name: "Ala Nowak" }),
      ).toBeVisible();
      // Firefox aborts a goto made while the home page, reached by the
      // redirect, is still fetching (NS_BINDING_ABORTED): let it settle.
      await page.waitForLoadState("networkidle");
      await openPage(page, LANDING_PATH);
      await getStart(page).click();
      await expect(page.getByRole("dialog")).toBeHidden();
      await expect(page).toHaveURL(NEW_QUIZ_PATH);
    });
  });

  test("Scenario: A visitor closes the dialog", async ({ page }) => {
    await mockAuthApi(page);

    const dialog =
      await test.step(`Given the dialog opened from "${CREATE}" on a phone`, async () => {
        await page.setViewportSize({ width: 360, height: 740 });

        return openCreateDialog(page);
      });

    await test.step("When they press Escape", async () => {
      await expectFocusInside(dialog);
      await page.keyboard.press("Escape");
    });

    await test.step("Then the dialog closes and the page is as before", async () => {
      await expect(dialog).toBeHidden();
      await expect(page).toHaveURL(LANDING_PATH);
      await expect(getStart(page)).toBeFocused();
    });
  });
});
