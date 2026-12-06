import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { DRAFT_ID, draftWithItems } from "./draft.fixture";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

// The draft lives in the browser: the scenario puts it there from a page of
// the app, then opens it on Wyniki.
const openResults = async (page: Page) => {
  await openPage(page, "/editor/not-a-draft");
  await seedDrafts(page, [draftWithItems]);
  await openPage(page, `/editor/${DRAFT_ID}?tab=results`);
  await expect(
    page.getByRole("button", { name: /^Ustawienia modułu:/ }).first(),
  ).toBeVisible();
};

const saved = (page: Page) =>
  expect(page.getByRole("status").first()).toHaveText("Szkic · zapisano");

test.describe("Feature: Wyniki of a quiz", () => {
  test("Scenario: An author adds a double axis, picks its axis and fixes the axis in the drawer", async ({
    page,
  }) => {
    // Given a draft with a header and the axis "Transport"
    await openResults(page);

    // When the author adds a double axis from the panel of modules
    await page.getByRole("button", { name: /^Oś dwustronna/ }).click();

    // Then its settings are open
    const settings = page.getByRole("region", {
      name: "Ustawienia: Oś dwustronna",
    });
    await expect(settings).toBeVisible();

    // When the author picks the axis
    await settings.getByRole("button", { name: /^Oś/ }).first().click();
    await page.getByRole("menuitemradio", { name: "Transport" }).click();

    // Then the module shows it
    await expect(page.getByText("Miasto pieszych").first()).toBeVisible();

    // When the author renames the axis in the drawer
    await settings.getByRole("button", { name: "Edytuj oś" }).click();
    const drawer = page.getByRole("dialog", { name: "Oś modułu" });
    await expect(drawer).toBeVisible();
    await drawer
      .getByRole("textbox", { name: "Nazwa osi" })
      .fill("Komunikacja");
    await page.keyboard.press("Tab");
    await drawer.getByRole("button", { name: "Zamknij" }).click();

    // Then the axis has the new name everywhere, also after a reload
    await saved(page);
    await page.reload();
    await page.getByRole("tab", { name: /Podstawy/ }).click();
    await expect(page.getByText("Komunikacja").first()).toBeVisible();
  });

  test("Scenario: An author deletes a module with the slider", async ({
    page,
  }) => {
    // Given a draft with a header
    await openResults(page);

    // When the author opens the header's settings and deletes it
    await page
      .getByRole("button", { name: /^Ustawienia modułu:/ })
      .first()
      .click();
    await page.getByRole("button", { name: "Usuń moduł" }).click();
    const slider = page.getByRole("slider", { name: "Przesuń, aby usunąć" });
    await slider.focus();
    await page.keyboard.press("End");

    // Then the quiz has no module and the panel offers the header again
    await expect(
      page.getByRole("button", { name: /^Ustawienia modułu:/ }),
    ).toHaveCount(0);
    await saved(page);
    await page.reload();
    await expect(
      page.getByRole("button", { name: /^Ustawienia modułu:/ }),
    ).toHaveCount(0);
  });
});
