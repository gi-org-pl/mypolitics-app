import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { DRAFT_ID, DRAFT_TITLE, draftWithItems } from "./draft.fixture";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

// The draft lives in the browser: the scenario puts it there from a page of
// the app, then opens it on Podstawy, the tab a draft opens on.
const openBasics = async (page: Page) => {
  await openPage(page, "/editor/not-a-draft");
  await seedDrafts(page, [draftWithItems]);
  await openPage(page, `/editor/${DRAFT_ID}`);
  await expect(
    page.getByRole("textbox", { name: "Tytuł quizu", exact: true }),
  ).toHaveValue(DRAFT_TITLE);
};

const saved = (page: Page) =>
  expect(page.getByRole("status").first()).toHaveText("Szkic · zapisano");

test.describe("Feature: Podstawy of a quiz", () => {
  test("Scenario: An author starts an axis in the outline and gives it an orientation", async ({
    page,
  }) => {
    // Given a draft with one axis
    await openBasics(page);
    const axes = page.getByRole("region", { name: "Osie" });
    await expect(axes.getByRole("group", { name: /^Oś:/ })).toHaveCount(1);

    // When the author types a title into the outline axis
    await axes.getByRole("textbox", { name: "Tytuł nowej osi" }).click();
    await page.keyboard.type("Parkowanie");
    await page.keyboard.press("Enter");

    // Then a new axis with that title is there, and a fresh outline below it
    const parking = axes.getByRole("group", { name: "Oś: Parkowanie" });
    await expect(parking).toBeVisible();
    await expect(axes.getByRole("group", { name: "Nowa oś" })).toBeVisible();

    // When the author picks an orientation for its left end
    await parking
      .getByRole("button", { name: /Dodaj orientację: Parkowanie · Lewa/ })
      .click();
    await page.getByRole("radio", { name: "Miasto pieszych" }).click();

    // Then the end holds it, and both are kept after a reload
    await expect(parking.getByText("Miasto pieszych")).toBeVisible();
    await saved(page);
    await page.reload();
    await expect(
      page
        .getByRole("group", { name: "Oś: Parkowanie" })
        .getByText("Miasto pieszych"),
    ).toBeVisible();
  });

  test("Scenario: An author adds a language to the quiz", async ({ page }) => {
    // Given a draft in Polish
    await openBasics(page);
    const languages = page.getByRole("region", { name: "Języki" });

    // When the author adds English
    await languages.getByRole("button", { name: "Dodaj język" }).click();
    await page.getByRole("menuitem", { name: /angielski/ }).click();

    // Then the quiz has it after the main language, also after a reload
    await expect(languages.getByText("angielski")).toBeVisible();
    await saved(page);
    await page.reload();
    await expect(
      page.getByRole("region", { name: "Języki" }).getByText("angielski"),
    ).toBeVisible();
  });
});
