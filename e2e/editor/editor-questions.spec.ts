import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { DRAFT_ID, draftWithItems } from "./draft.fixture";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

// The draft lives in the browser: the scenario puts it there, then opens it on
// Pytania.
const openQuestions = async (page: Page) => {
  await seedDrafts(page, [draftWithItems]);
  await openPage(page, `/editor/${DRAFT_ID}?tab=questions`);
  await expect(page.getByRole("group", { name: "Pytanie 1" })).toBeVisible();
};

const saved = (page: Page) =>
  expect(page.getByRole("status").first()).toHaveText("Szkic · zapisano");

// The dialog moves the focus to its close button once it has opened. A key
// sent to the slider before that would land on the close button.
const deleteQuestion = async (page: Page, number: number) => {
  await page
    .getByRole("button", { name: `Więcej: pytanie ${number}` })
    .press("Enter");
  await page.getByRole("menuitem", { name: "Usuń pytanie" }).press("Enter");
  const dialog = page.getByRole("dialog", {
    name: `Usunąć pytanie ${number}?`,
  });
  await expect(
    dialog.getByRole("button", { name: "Zamknij okno" }),
  ).toBeFocused();
  await dialog
    .getByRole("slider", { name: "Przesuń, aby usunąć" })
    .press("End");
};

test.describe("Feature: Pytania of a quiz", () => {
  test("Scenario: An author writes a new question, gives it the scale and matches an answer", async ({
    page,
  }) => {
    // Given a draft with three questions
    await openQuestions(page);

    // When the author types a question into the outline question
    await page.getByRole("textbox", { name: "Treść nowego pytania" }).click();
    await page.keyboard.type("Tramwaj powinien jeździć całą noc.");

    // Then it is the fourth question, open, with the typing in its text
    const card = page.getByRole("group", { name: "Pytanie 4" });
    await expect(
      card.getByRole("textbox", { name: "Treść pytania" }),
    ).toHaveValue("Tramwaj powinien jeździć całą noc.");

    // When the author adds the agreement scale
    await card
      .getByRole("button", { name: "Dodaj skalę zgadzam się / nie zgadzam" })
      .click();

    // Then the four steps are its answers
    await expect(
      card.getByRole("textbox", { name: "Treść odpowiedzi", exact: true }),
    ).toHaveCount(4);

    // When the author matches the first answer to an orientation
    await card.getByRole("tab", { name: "Dopasowanie" }).click();
    await card
      .getByRole("button", {
        name: "Dodaj orientację: Zdecydowanie się zgadzam",
      })
      .click();
    await page.getByRole("checkbox", { name: "Miasto pieszych" }).click();
    await page.getByRole("button", { name: /^Gotowe/ }).click();

    // Then the answer supports it, also after a reload
    await expect(card.getByText("Miasto pieszych")).toBeVisible();
    await saved(page);
    await page.reload();
    const reloaded = page.getByRole("group", { name: "Pytanie 4" });
    await reloaded
      .getByRole("button", { name: "Pytanie 4", exact: true })
      .click();
    await reloaded.getByRole("tab", { name: "Dopasowanie" }).click();
    await expect(reloaded.getByText("Miasto pieszych")).toBeVisible();
  });

  test("Scenario: An author adds a category, puts a question in it and filters the list", async ({
    page,
  }) => {
    // Given a draft with three questions and no category
    await openQuestions(page);

    // When the author adds the category "Transport" in the Kategorie panel
    await page.getByRole("button", { name: "Kategorie", exact: true }).click();
    await page.getByRole("button", { name: "Dodaj kategorię" }).click();
    await page.keyboard.type("Transport");
    await page.getByRole("button", { name: "Zamknij kategorie" }).click();

    // And puts the first question in it
    const first = page.getByRole("group", { name: "Pytanie 1" });
    await first.getByRole("button", { name: /^Kategoria pytania 1/ }).click();
    await page.getByRole("menuitemradio", { name: "Transport" }).click();

    // Then the chip of the category counts it, and picking the chip leaves
    // only that question
    const transport = page.getByRole("button", { name: "Transport 1" });
    await expect(transport).toBeVisible();
    await transport.click();
    await expect(page.getByRole("group", { name: /^Pytanie \d$/ })).toHaveCount(
      1,
    );
    await expect(first).toBeVisible();

    // When the author goes back to every question and searches
    await page.getByRole("button", { name: "Wszystkie 3" }).click();
    await page
      .getByRole("searchbox", { name: "Szukaj pytania" })
      .fill("inwestycji");

    // Then only the matching question is left
    await expect(page.getByRole("group", { name: /^Pytanie \d$/ })).toHaveCount(
      1,
    );
    await expect(page.getByRole("group", { name: "Pytanie 3" })).toBeVisible();
  });

  test("Scenario: An author adds an orientation from the pool of Pytania", async ({
    page,
  }) => {
    // Given a draft open on Pytania
    await openQuestions(page);

    // When the author adds an orientation from the pool beside the questions
    const pool = page.getByRole("region", { name: "Orientacje" });
    await pool.getByRole("button", { name: "Nowa" }).click();
    const form = page.getByRole("dialog", { name: "Nowa orientacja" });
    await form.getByRole("textbox", { name: "Nazwa" }).fill("Rowerzysta");
    await form.getByRole("button", { name: "Dodaj orientację" }).click();

    // Then the pool shows it, ready to be matched to an answer
    await expect(form).toBeHidden();
    await expect(pool.getByText("Rowerzysta")).toBeVisible();
    await saved(page);
  });

  test("Scenario: An author deletes questions with the keyboard and stays in the list", async ({
    page,
  }) => {
    // Given a draft with three questions
    await openQuestions(page);
    const questions = page.getByRole("group", { name: /^Pytanie \d$/ });
    await expect(questions).toHaveCount(3);

    // When the author deletes the middle one
    await deleteQuestion(page, 2);

    // Then the focus is on the question that took its place
    await expect(questions).toHaveCount(2);
    const second = page.getByRole("group", { name: "Pytanie 2" });
    await expect(
      second.getByRole("textbox", { name: "Treść pytania" }),
    ).toHaveValue("Połowę inwestycji powinni wybierać mieszkańcy.");
    await expect(second).toBeFocused();

    // When the author deletes that one too, now the last
    await deleteQuestion(page, 2);

    // Then the focus is on the question before it
    await expect(questions).toHaveCount(1);
    await expect(page.getByRole("group", { name: "Pytanie 1" })).toBeFocused();
  });
});
