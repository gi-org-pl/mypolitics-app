import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { DRAFT_ID, DRAFT_TITLE, draftWithItems } from "./draft.fixture";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

// The draft lives in the browser: the scenario puts it there from a page of
// the app, then opens it on Podstawy, where the orientation pool is.
const openBasics = async (page: Page) => {
  await openPage(page, "/editor/not-a-draft");
  await seedDrafts(page, [draftWithItems]);
  await openPage(page, `/editor/${DRAFT_ID}`);
  await expect(
    page.getByRole("textbox", { name: "Tytuł quizu", exact: true }),
  ).toHaveValue(DRAFT_TITLE);
};

const pool = (page: Page) => page.getByRole("region", { name: "Orientacje" });

test.describe("Feature: Orientations of a quiz", () => {
  test("Scenario: An author adds an orientation with its avatar, renames it and deletes it", async ({
    page,
  }) => {
    // Given a draft open on Podstawy
    await openBasics(page);

    // When the author adds an orientation with a name, a colour and an
    // avatar: a figure with a rose
    await pool(page).getByRole("button", { name: "Nowa" }).click();
    const form = page.getByRole("dialog", { name: "Nowa orientacja" });
    await form.getByRole("textbox", { name: "Nazwa" }).fill("Rowerzysta");
    await form.getByRole("button", { name: /^Kolor / }).click();
    await page
      .getByRole("menuitemradio", { name: "Morski", exact: true })
      .click();
    await form
      .getByRole("radiogroup", { name: "Awatar" })
      .getByText("Postać", { exact: true })
      .click();
    await expect(form.getByText("Wygląd postaci")).toBeVisible();
    await form.getByRole("button", { name: "róża", exact: true }).click();
    await form.getByRole("button", { name: "Dodaj orientację" }).click();

    // Then the pool shows it
    await expect(form).toBeHidden();
    await expect(pool(page).getByText("Rowerzysta")).toBeVisible();

    // When the author opens it from the pool and renames it
    await pool(page).getByText("Rowerzysta").click();
    const edit = page.getByRole("dialog", { name: "Edytuj orientację" });
    await edit.getByRole("textbox", { name: "Nazwa" }).fill("Cyklista");
    await edit.getByRole("button", { name: "Zapisz" }).click();

    // Then the pool shows the new name, also after a reload
    await expect(pool(page).getByText("Cyklista")).toBeVisible();
    await expect(page.getByRole("status").first()).toHaveText(
      "Szkic · zapisano",
    );
    await page.reload();
    await expect(pool(page).getByText("Cyklista")).toBeVisible();

    // When the author opens it again, the avatar is the one chosen
    await pool(page).getByText("Cyklista").click();
    const reopened = page.getByRole("dialog", { name: "Edytuj orientację" });
    await expect(reopened.getByRole("radio", { name: "Postać" })).toBeChecked();
    await expect(
      reopened.getByRole("button", { name: "róża", exact: true }),
    ).toHaveAttribute("aria-pressed", "true");

    // And deletes it, sliding to confirm
    await reopened.getByRole("button", { name: "Usuń" }).click();
    const slider = page.getByRole("slider", { name: "Przesuń, aby usunąć" });
    await slider.focus();
    await page.keyboard.press("End");

    // Then it is gone from the pool
    await expect(pool(page).getByText("Cyklista")).toBeHidden();
  });
});
