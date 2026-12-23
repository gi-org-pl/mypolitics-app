import { expect, type Locator, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { openFullResult } from "../survey/openFullResult";
import {
  expectWaitingForReview,
  isPhone,
  leftToDo,
  openTab,
  PATH_VIEWPORTS,
  savedOnAccount,
  sendForReview,
  startBlankQuiz,
  titleField,
} from "./editorPath";
import { mockPublishApi } from "./mockPublishApi";

startWithDecidedConsent();

const TITLE = "Budżet obywatelski 2026";
const QUESTIONS = [
  "Miasto może zaciągnąć kredyt na budowę nowej linii tramwajowej.",
  "Podatek od nieruchomości powinien być jak najniższy.",
  "Część budżetu powinni co roku wybierać mieszkańcy.",
];

// Fills the form of a new orientation as the board does: a name and the idea
// kind.
const addOrientation = async (page: Page, name: string) => {
  const form = page.getByRole("dialog", { name: "Nowa orientacja" });
  await form.getByRole("textbox", { name: "Nazwa" }).fill(name);
  await form.getByRole("button", { name: "Typ orientacji" }).click();
  await page.getByRole("menuitemradio", { name: /^Idea/ }).click();
  await form.getByRole("button", { name: "Dodaj orientację" }).click();
  await expect(form).toBeHidden();
};

// Writes a question into the outline question, gives it the agreement scale
// and matches its two strongest answers to the two orientations.
const writeQuestion = async (page: Page, number: number, text: string) => {
  await page.getByRole("textbox", { name: "Treść nowego pytania" }).click();
  // The first letter makes the outline a question; the rest goes into it.
  await page.keyboard.type(text.slice(0, 1));
  const card = page.getByRole("group", { name: `Pytanie ${number}` });
  const field = card.getByRole("textbox", { name: "Treść pytania" });
  await field.fill(text);
  await expect(field).toHaveValue(text);
  // A new question opens on the part the author had open last.
  await card.getByRole("tab", { name: "Odpowiedzi" }).click();
  await card
    .getByRole("button", { name: "Dodaj skalę zgadzam się / nie zgadzam" })
    .click();
  await card.getByRole("tab", { name: "Dopasowanie" }).click();
  await matchAnswer(
    page,
    card,
    "Zdecydowanie się zgadzam",
    "Śmiałe inwestycje",
  );
  await matchAnswer(
    page,
    card,
    "Zdecydowanie się nie zgadzam",
    "Niskie podatki",
  );
};

const matchAnswer = async (
  page: Page,
  card: Locator,
  answer: string,
  orientation: string,
) => {
  await card
    .getByRole("button", { name: `Dodaj orientację: ${answer}` })
    .click();
  await page.getByRole("checkbox", { name: orientation }).click();
  await page.getByRole("button", { name: /^Gotowe/ }).click();
  await expect(
    card
      .getByRole("listitem")
      .filter({ hasText: answer })
      .getByText(orientation),
  ).toBeVisible();
};

for (const viewport of PATH_VIEWPORTS) {
  test.describe(`Feature: A quiz from a blank page (${viewport.name})`, () => {
    test.use({ viewport });

    test("Scenario: An author builds a quiz from scratch, tries it and sends it for review", async ({
      page,
    }) => {
      // The longest path of the editor: every tab, the trial run and the send.
      test.slow();
      const api = await mockPublishApi(page);

      await test.step("Given the start page of a new quiz", async () => {
        await openPage(page, "/editor/new");
      });

      await test.step("When the author starts on their own with a title", async () => {
        await startBlankQuiz(page, TITLE);
      });

      await test.step("And adds two orientations on Podstawy", async () => {
        const pool = page.getByRole("region", { name: "Orientacje" });
        await pool.getByRole("button", { name: "Dodaj orientację" }).click();
        await addOrientation(page, "Niskie podatki");
        await pool.getByRole("button", { name: "Nowa" }).click();
        await addOrientation(page, "Śmiałe inwestycje");
        await expect(pool.getByText("Niskie podatki")).toBeVisible();
        await expect(pool.getByText("Śmiałe inwestycje")).toBeVisible();
      });

      await test.step("And writes three questions on Pytania and matches their answers", async () => {
        await openTab(page, /^Pytania/);
        for (const [index, text] of QUESTIONS.entries()) {
          await writeQuestion(page, index + 1, text);
        }
      });

      await test.step("And adds a ranking on Wyniki", async () => {
        await openTab(page, /^Wyniki/);
        // A phone keeps the modules in a sheet behind a button.
        if (isPhone(page)) {
          await page.getByRole("button", { name: "Dodaj moduł" }).click();
        }
        await page.getByRole("button", { name: /^Ranking/ }).click();
        const settings = page.getByRole("region", {
          name: "Ustawienia: Ranking",
        });
        await expect(settings).toBeVisible();
        await settings
          .getByRole("button", { name: "Orientacje", exact: true })
          .click();
        await page.getByRole("menuitemradio", { name: "Idee" }).click();
        await settings
          .getByRole("button", { name: "Zamknij ustawienia modułu" })
          .click();
        await expect(settings).toBeHidden();
      });

      await test.step("Then nothing is left to do and the draft is ready to send", async () => {
        await savedOnAccount(page, "Gotowe do wysłania");
        await expect(leftToDo(page)).toBeHidden();
        await expect(
          page.getByRole("button", { name: "Wyślij do sprawdzenia" }),
        ).toBeEnabled();
      });

      await test.step("When the author tries the quiz and agrees strongly with every question", async () => {
        await page.getByRole("link", { name: "Wypróbuj" }).click();
        await expect(page.getByText("Nieopublikowany")).toBeVisible();
        for (const text of QUESTIONS) {
          await expect(
            page.getByText(text, { exact: true }).first(),
          ).toBeVisible();
          await page
            .getByRole("button", {
              name: "Zdecydowanie się zgadzam",
              exact: true,
            })
            .click();
        }
        // The identity card at the end is optional.
        await page.getByRole("button", { name: "Pomiń" }).click();
        await openFullResult(page);
      });

      await test.step("Then the ranking puts the orientation those answers support first", async () => {
        const ranking = page.getByRole("main").getByRole("listitem");
        await expect(ranking).toHaveText(
          [/^Śmiałe inwestycje/, /^Niskie podatki/],
          {
            timeout: 15_000,
          },
        );
      });

      await test.step("When the author goes back and sends the quiz for review", async () => {
        await page.getByRole("link", { name: "Wróć do edycji" }).click();
        await expect(titleField(page)).toHaveValue(TITLE);
        await sendForReview(page);
      });

      await test.step("Then the API holds it in review and the draft waits", async () => {
        await expectWaitingForReview(page);
        expect(
          api.writes.filter(
            ({ method, path }) => method === "POST" && path === "/survey",
          ),
        ).toHaveLength(1);
        expect(
          api.writes
            .filter(({ path }) => path.endsWith("/status"))
            .map(({ body }) => body),
        ).toEqual([{ status: "READY_FOR_REVIEW" }]);
      });

      await test.step("When the author opens Moje quizy", async () => {
        await openPage(page, "/editor");
      });

      await test.step("Then the quiz is listed once, waiting for review", async () => {
        const card = page.getByRole("article", { name: TITLE });
        await expect(card).toHaveCount(1);
        await expect(card).toContainText("Czeka na sprawdzenie");
      });
    });
  });
}
