import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { DRAFT_ID, draftWithItems } from "./draft.fixture";
import { leftToDo, PATH_VIEWPORTS, saved } from "./editorPath";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

const QUESTION =
  "Miasto może zaciągnąć kredyt na budowę nowej linii tramwajowej.";

// The draft lives in the browser: the scenario puts it there from a page of
// the app, then opens it on the questions tab.
const openQuestions = async (page: Page) => {
  await openPage(page, "/editor/not-a-draft");
  await seedDrafts(page, [draftWithItems]);
  await openPage(page, `/editor/${DRAFT_ID}?tab=questions`);
  await expect(page.getByRole("group", { name: "Pytanie 1" })).toBeVisible();
};

const question = (page: Page) => page.getByRole("group", { name: "Pytanie 4" });

// The row of an answer: in the answers part its text is in a field, so the
// row is found by its grip; in the matching part by its text.
const answerRow = (page: Page, answer: string) =>
  question(page)
    .getByRole("listitem")
    .filter({
      has: page
        .getByRole("button", { name: `Przeciągnij: ${answer}`, exact: true })
        .or(page.getByText(answer, { exact: true })),
    });

for (const viewport of PATH_VIEWPORTS) {
  test.describe(`Feature: A question and its matching (${viewport.name})`, () => {
    test.use({ viewport });

    test("Scenario: An author writes a question, weighs an answer and matches it to an orientation", async ({
      page,
    }) => {
      await test.step("Given a draft with three questions open on Pytania", async () => {
        await openQuestions(page);
        await expect(leftToDo(page)).toHaveAccessibleName(/^Do uzupełnienia 1/);
      });

      await test.step("When the author writes a question into the outline", async () => {
        await page
          .getByRole("textbox", { name: "Treść nowego pytania" })
          .click();
        // The first letter makes the outline a question; the rest goes into it.
        await page.keyboard.type(QUESTION.slice(0, 1));
        await question(page)
          .getByRole("textbox", { name: "Treść pytania" })
          .fill(QUESTION);
      });

      await test.step("Then the question asks for answers that count", async () => {
        await expect(
          question(page).getByText("Dodaj odpowiedzi", { exact: true }),
        ).toBeVisible();
      });

      await test.step("When the author adds the agreement scale with one button", async () => {
        await question(page)
          .getByRole("button", {
            name: "Dodaj skalę zgadzam się / nie zgadzam",
          })
          .click();
      });

      await test.step("Then the four steps are its answers, none counted yet, noted in the list and not on the card", async () => {
        await expect(
          question(page).getByRole("textbox", {
            name: "Treść odpowiedzi",
            exact: true,
          }),
        ).toHaveCount(4);
        await expect(
          question(page).getByText("Żadna odpowiedź nie wpływa na wynik"),
        ).toBeHidden();
        await expect(leftToDo(page)).toHaveAccessibleName(/^Do uzupełnienia 2/);
        await leftToDo(page).click();
        await expect(
          page
            .getByRole("dialog", { name: /^Do uzupełnienia 2/ })
            .getByRole("button", {
              name: "Uwaga Pytanie 4 Żadna odpowiedź nie wpływa na wynik",
            }),
        ).toBeVisible();
        await page.keyboard.press("Escape");
      });

      await test.step('When the author doubles the weight of "Zgadzam się"', async () => {
        await answerRow(page, "Zgadzam się")
          .getByRole("button", { name: "Waga odpowiedzi: ×1" })
          .click();
        await page.getByRole("menuitemradio", { name: /×2/ }).click();
      });

      await test.step("Then the answer counts twice", async () => {
        await expect(
          answerRow(page, "Zgadzam się").getByRole("button", {
            name: "Waga odpowiedzi: ×2",
          }),
        ).toBeVisible();
      });

      await test.step("When the author matches it to an orientation found by searching", async () => {
        await question(page).getByRole("tab", { name: "Dopasowanie" }).click();
        await question(page)
          .getByRole("button", { name: "Dodaj orientację: Zgadzam się" })
          .click();
        const picker = page.getByRole("region", {
          name: "Dodaj do Zgadzam się",
        });
        await picker
          .getByRole("searchbox", { name: "Szukaj orientacji" })
          .fill("pieszych");
        await expect(picker.getByRole("checkbox")).toHaveCount(1);
        await picker.getByRole("checkbox", { name: "Miasto pieszych" }).click();
        await picker.getByRole("button", { name: "Gotowe (1)" }).click();
        await expect(picker).toBeHidden();
      });

      await test.step("Then the question is complete: nothing is left to fix in it", async () => {
        await expect(
          answerRow(page, "Zgadzam się").getByText("Miasto pieszych"),
        ).toBeVisible();
        await expect(
          question(page).getByText("Żadna odpowiedź nie wpływa na wynik"),
        ).toBeHidden();
        await expect(leftToDo(page)).toHaveAccessibleName(/^Do uzupełnienia 1/);
        await saved(page);
      });

      await test.step("And the weight and the match are kept after a reload", async () => {
        await page.reload();
        await question(page)
          .getByRole("button", { name: "Pytanie 4", exact: true })
          .click();
        await question(page).getByRole("tab", { name: "Dopasowanie" }).click();
        const row = answerRow(page, "Zgadzam się");
        await expect(row.getByText("Waga ×2")).toBeVisible();
        await expect(row.getByText("Miasto pieszych")).toBeVisible();
      });
    });
  });
}
