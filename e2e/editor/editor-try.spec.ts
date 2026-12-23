import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { openFullResult } from "../survey/openFullResult";
import {
  DRAFT_ID,
  DRAFT_TITLE,
  draftWithItems,
  readyDraft,
} from "./draft.fixture";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

const PHONE_VIEWPORT = { width: 390, height: 844 };

// Drafts live in the browser: the scenario puts them there from a page of the
// app, then opens the draft on its Pytania tab.
const openQuestionsTab = async (page: Page) => {
  await openPage(page, "/editor/not-a-draft");
  await seedDrafts(page, [draftWithItems, readyDraft]);
  await openPage(page, `/editor/${DRAFT_ID}?tab=questions`);
  await expect(
    page.getByRole("textbox", { name: "Tytuł quizu", exact: true }),
  ).toHaveValue(DRAFT_TITLE);
};

// Every request the run makes to the API about results and answers.
const watchResultRequests = (page: Page) => {
  const requests: string[] = [];

  page.on("request", (request) => {
    if (/\/api\/v1\/(result|survey)/.test(request.url())) {
      requests.push(`${request.method()} ${request.url()}`);
    }
  });

  return requests;
};

const answer = (page: Page) =>
  page.getByRole("button", { name: "Zgadzam się", exact: true }).click();

// The question on screen. The questions of the run beside the
// questionnaire repeat its text, after it.
const question = (page: Page, text: string) =>
  page.getByText(text, { exact: true }).first();

test.describe("Feature: Trying a draft", () => {
  test("Scenario: An author takes their draft and sees its result, with nothing sent", async ({
    page,
  }) => {
    const requests = watchResultRequests(page);

    // Given a draft open on its Pytania tab, with a question without text
    await openQuestionsTab(page);

    // When the author opens "Wypróbuj"
    await page.getByRole("link", { name: "Wypróbuj" }).click();

    // Then the questionnaire runs on the draft, marked as not published
    await expect(page).toHaveURL(
      new RegExp(`/editor/${DRAFT_ID}/try[?]tab=questions$`),
    );
    await expect(
      page.getByRole("heading", { level: 1, name: DRAFT_TITLE }),
    ).toBeVisible();
    await expect(page.getByText("Nieopublikowany")).toBeVisible();
    await expect(
      question(
        page,
        "Centrum miasta powinno być zamknięte dla samochodów w weekendy.",
      ),
    ).toBeVisible();

    // When they answer the two questions that have text and skip the rest
    await answer(page);
    await expect(
      question(page, "Połowę inwestycji powinni wybierać mieszkańcy."),
    ).toBeVisible();
    await answer(page);
    await page.getByRole("button", { name: "Pomiń" }).click();

    // Then the short card comes first and leads to the result, both calculated
    // in the browser, and nothing was sent
    await openFullResult(page);
    await expect(
      page.getByRole("heading", { level: 2, name: "Miasto pieszych" }),
    ).toBeVisible();
    expect(requests).toEqual([]);
  });

  test("Scenario: An author asks for the result early and starts again", async ({
    page,
  }) => {
    // Given "Wypróbuj" of a draft after one answer
    await openQuestionsTab(page);
    await page.getByRole("link", { name: "Wypróbuj" }).click();
    await answer(page);
    const questions = page.getByRole("complementary", { name: /^Pytania/ });

    await expect(
      questions.getByRole("listitem").filter({
        hasText: "Połowę inwestycji powinni wybierać mieszkańcy.",
      }),
    ).toHaveAttribute("aria-current", "step");

    // When the author asks for the result of the answers so far
    await questions.getByRole("button", { name: "Pokaż wyniki" }).click();

    // Then the result shows at once
    await expect(
      page.getByRole("heading", { level: 2, name: "Miasto pieszych" }),
    ).toBeVisible();

    // When they start again
    await page.getByRole("button", { name: "Od początku" }).click();

    // Then the first question is on screen again
    await expect(
      question(
        page,
        "Centrum miasta powinno być zamknięte dla samochodów w weekendy.",
      ),
    ).toBeVisible();
  });

  test("Scenario: An author on a phone goes back to the tab they came from", async ({
    page,
  }) => {
    await page.setViewportSize(PHONE_VIEWPORT);

    // Given "Wypróbuj" opened from the Pytania tab
    await openQuestionsTab(page);
    await page.getByRole("link", { name: "Wypróbuj" }).click();
    await expect(page.getByText("Nieopublikowany")).toBeVisible();

    // When the author goes back to editing
    await page.getByRole("link", { name: "Wróć do edycji" }).click();

    // Then the editor is open on Pytania
    await expect(page).toHaveURL(
      new RegExp(`/editor/${DRAFT_ID}[?]tab=questions$`),
    );
    await expect(
      page
        .getByRole("tablist", { name: "Części quizu" })
        .getByRole("tab", { name: /^Pytania/ }),
    ).toHaveAttribute("aria-selected", "true");
  });

  test("Scenario: An author renames the draft and opens Wypróbuj at once", async ({
    page,
  }) => {
    const title = "Miasto dla ludzi";

    // Given a draft open on its Pytania tab
    await openQuestionsTab(page);

    // When the author renames it and opens "Wypróbuj" before the save's delay
    const field = page.getByRole("textbox", {
      name: "Tytuł quizu",
      exact: true,
    });
    await field.fill(title);
    await field.press("Enter");
    await page.getByRole("link", { name: "Wypróbuj" }).click();

    // Then the questionnaire runs on the new title
    await expect(
      page.getByRole("heading", { level: 1, name: title }),
    ).toBeVisible();

    // And the editor still has it after going back and reloading
    await page.getByRole("link", { name: "Wróć do edycji" }).click();
    await expect(field).toHaveValue(title);
    await page.reload();
    await expect(field).toHaveValue(title);
  });
});
