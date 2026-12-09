import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockAuthApi } from "./mockAuthApi";

startWithDecidedConsent();

// The account endpoints of the API are answered by mockAuthApi: Google signs
// in at once and sends the browser back to the home page.
const CREATE = "Otwórz edytor";
const EDITOR_PATH = /\/editor$/;
const DIALOG = "Najpierw zaloguj się";
const LINE = "Quiz zapiszemy na Twoim koncie. Pierwsze logowanie je zakłada.";

const openCreateDialog = async (page: Page) => {
  await openPage(page, "/");
  await page.getByRole("main").getByRole("button", { name: CREATE }).click();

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
      await test.step("Given a signed-out visitor on the home page", async () => {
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

    await test.step("Then the API brings them back signed in, and the editor opens without asking again", async () => {
      await expect(page).toHaveURL(/\/$/);
      await expect(
        page.getByRole("banner").getByRole("button", { name: "Ala Nowak" }),
      ).toBeVisible();
      await page
        .getByRole("main")
        .getByRole("button", { name: CREATE })
        .click();
      await expect(page.getByRole("dialog")).toBeHidden();
      await expect(page).toHaveURL(EDITOR_PATH);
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
      await page.keyboard.press("Escape");
    });

    await test.step("Then the dialog closes and the page is as before", async () => {
      await expect(dialog).toBeHidden();
      await expect(
        page.getByRole("main").getByRole("button", { name: CREATE }),
      ).toBeFocused();
    });
  });
});
