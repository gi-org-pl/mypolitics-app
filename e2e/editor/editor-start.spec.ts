import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";

startWithDecidedConsent();

const DRAFT_ADDRESS = /\/editor\/[\da-f-]{36}(\?|$)/;

// The way to start is chosen on its card: the radio inside is visually
// hidden, so the author clicks the card, which is the radio's label.
const chooseStart = async (page: Page, name: string) => {
  await page.getByText(name, { exact: true }).click();
  await expect(
    page.getByRole("radio", { name: new RegExp(`^${name}`) }),
  ).toBeChecked();
};

const tab = (page: Page, name: RegExp) =>
  page
    .getByRole("tablist", { name: "Części quizu" })
    .getByRole("tab", { name });

test.describe("Feature: Starting a new quiz", () => {
  test("Scenario: An author starts a quiz on their own and lands in the new draft", async ({
    page,
  }) => {
    // Given the start page of a new quiz
    await openPage(page, "/editor/new");

    // When the author starts on their own with a title
    await chooseStart(page, "Samodzielnie");
    await page
      .getByRole("textbox", { name: "Tytuł quizu" })
      .fill("Budżet obywatelski 2026");
    await page.getByRole("button", { name: "Utwórz szkic" }).click();

    // Then the new draft opens on Podstawy with that title
    await expect(page).toHaveURL(DRAFT_ADDRESS);
    await expect(
      page.getByRole("textbox", { name: "Tytuł quizu", exact: true }),
    ).toHaveValue("Budżet obywatelski 2026");
    await expect(tab(page, /^Podstawy/)).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  test("Scenario: An author copies the questions of the sample quiz without its orientations", async ({
    page,
  }) => {
    // Given the start page of a new quiz
    await openPage(page, "/editor/new");

    // When the author copies the sample quiz without its orientations
    await chooseStart(page, "Z innego quizu");
    await page
      .getByRole("textbox", { name: "Tytuł nowego quizu" })
      .fill("Moje miasto");
    await page.getByRole("radio", { name: /Przykładowy quiz/ }).check();
    await page.getByRole("checkbox", { name: /Orientacje z typami/ }).click();
    await expect(
      page.getByRole("region", { name: "Nowy quiz dostanie" }),
    ).toContainText("Orientacje");
    await page.getByRole("button", { name: "Utwórz szkic" }).click();

    // Then the draft opens with the copied title, and its questions wait to
    // be matched
    await expect(page).toHaveURL(DRAFT_ADDRESS);
    await expect(
      page.getByRole("textbox", { name: "Tytuł quizu", exact: true }),
    ).toHaveValue("Moje miasto");
    await expect(
      page.getByRole("button", { name: /Do uzupełnienia/ }),
    ).toBeVisible();
  });
});
