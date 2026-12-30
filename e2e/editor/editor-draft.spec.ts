import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import {
  DRAFT_ID,
  DRAFT_TITLE,
  draftWithItems,
  draftWithLongTexts,
  READY_DRAFT_ID,
  readyDraft,
} from "./draft.fixture";
import { mockPublishApi } from "./mockPublishApi";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

const PHONE_VIEWPORT = { width: 390, height: 844 };
const NARROW_PHONE_VIEWPORT = { width: 320, height: 640 };
const COMPUTER_VIEWPORT = { width: 1280, height: 800 };

// Drafts live in the browser: the scenario puts them there, then opens the
// draft's address.
const openDraft = async (page: Page, draftId: string) => {
  await seedDrafts(page, [draftWithItems, readyDraft]);
  await openPage(page, `/editor/${draftId}`);
  await expect(titleField(page)).toHaveValue(DRAFT_TITLE);
};

const titleField = (page: Page) =>
  page.getByRole("textbox", { name: "Tytuł quizu", exact: true });

const isWithinWindow = (page: Page) =>
  page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth,
  );

const tab = (page: Page, name: RegExp) =>
  page
    .getByRole("tablist", { name: "Części quizu" })
    .getByRole("tab", { name });

test.describe("Feature: A draft in the editor", () => {
  test("Scenario: An author renames a draft and finds the new title after a reload", async ({
    page,
  }) => {
    // Given a draft saved in this browser
    await openDraft(page, DRAFT_ID);
    await expect(page.getByRole("status").first()).toHaveText(
      "Szkic · zapisano",
    );

    // When the author types a new title and presses Enter
    await titleField(page).fill("Miasto dla ludzi");
    await titleField(page).press("Enter");
    await expect(page.getByRole("status").first()).toHaveText(
      "Szkic · zapisano",
    );

    // Then the title is kept after a reload
    await page.reload();
    await expect(titleField(page)).toHaveValue("Miasto dla ludzi");
  });

  test("Scenario: An author types a new title, stays in the field and finds it after a reload", async ({
    page,
  }) => {
    // Given a draft saved in this browser
    await openDraft(page, DRAFT_ID);

    // When the author types a new title and does not leave the field
    await titleField(page).fill("Miasto dla ludzi");
    await expect(titleField(page)).toBeFocused();
    await expect(page.getByRole("status").first()).toHaveText(
      "Szkic · zapisano",
    );

    // Then the title is kept after a reload
    await page.reload();
    await expect(titleField(page)).toHaveValue("Miasto dla ludzi");
  });

  test("Scenario: An author types a new title, reloads the page at once and finds it", async ({
    page,
  }) => {
    // Given a draft saved in this browser
    await openDraft(page, DRAFT_ID);

    // When the author types a new title and reloads before it is saved
    await titleField(page).fill("Miasto dla ludzi");
    await page.reload();

    // Then the title is kept
    await expect(titleField(page)).toHaveValue("Miasto dla ludzi");
  });

  test("Scenario: An author goes from 'Do uzupełnienia' to the question left without text", async ({
    page,
  }) => {
    // Given a draft with a question without text
    await openDraft(page, DRAFT_ID);

    // When the author opens the list and chooses the question
    await page.getByRole("button", { name: /^Do uzupełnienia/ }).click();
    await page
      .getByRole("dialog", { name: /Do uzupełnienia/ })
      .getByRole("button", { name: /Pytanie 2.*Wpisz treść pytania/ })
      .click();

    // Then the questions tab is open, also in the address
    await expect(tab(page, /^Pytania/)).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(page).toHaveURL(/\?tab=questions$/);

    // And the focus is in the text of that question
    await expect(
      page
        .getByRole("group", { name: "Pytanie 2" })
        .getByRole("textbox", { name: "Treść pytania" }),
    ).toBeFocused();
  });

  test("Scenario: An author sends a ready draft for review and withdraws it", async ({
    page,
  }) => {
    // Given a signed-in creator's draft with nothing left to do
    await mockPublishApi(page);
    await openDraft(page, READY_DRAFT_ID);

    // When the author sends it and confirms
    await page.getByRole("button", { name: "Wyślij do sprawdzenia" }).click();
    await page
      .getByRole("dialog", { name: "Wysłać quiz do sprawdzenia?" })
      .getByRole("button", { name: "Wyślij do sprawdzenia" })
      .click();

    // Then the draft waits for review and takes no edits
    await expect(page.getByText("Quiz czeka na sprawdzenie")).toBeVisible();
    await expect(titleField(page)).toHaveAttribute("readonly", "");

    // When the author withdraws it and confirms
    await page.getByRole("button", { name: "Wycofaj, aby edytować" }).click();
    await page
      .getByRole("dialog", { name: "Wycofać quiz ze sprawdzania?" })
      .getByRole("button", { name: "Wycofaj", exact: true })
      .click();

    // Then it is a draft that can be edited again
    await expect(
      page.getByRole("button", { name: "Wyślij do sprawdzenia" }),
    ).toBeVisible();
    await expect(titleField(page)).not.toHaveAttribute("readonly", "");
  });

  test("Scenario: An author opens the address of a draft this browser does not have", async ({
    page,
  }) => {
    // When the author opens an address of no draft
    await openPage(page, "/editor/not-a-draft");

    // Then the page says so and leads to the author's quizzes
    await expect(
      page.getByRole("heading", { name: "Nie ma takiego szkicu" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Moje quizy" }),
    ).toHaveAttribute("href", "/editor");
  });

  test("Scenario: Long texts of a draft stay in their place", async ({
    page,
  }) => {
    // Given a draft with a long title, and a question and an axis with a long word
    await openPage(page, "/editor/not-a-draft");
    await seedDrafts(page, [draftWithLongTexts]);

    // When the author opens it on a computer
    await page.setViewportSize(COMPUTER_VIEWPORT);
    await openPage(page, `/editor/${DRAFT_ID}`);
    await expect(titleField(page)).toBeVisible();

    // Then the title ends before the actions beside it
    const title = await titleField(page).boundingBox();
    const actions = await page
      .getByRole("region", { name: "Nagłówek edytora" })
      .getByRole("button", { name: "Słowniczek" })
      .boundingBox();
    expect((title?.x ?? 0) + (title?.width ?? 0)).toBeLessThanOrEqual(
      actions?.x ?? 0,
    );

    // And on a narrow phone neither the axis nor the question widens the page
    await page.setViewportSize(NARROW_PHONE_VIEWPORT);
    await expect(
      page.getByRole("textbox", { name: "Nazwa osi" }),
    ).toBeVisible();
    expect(await isWithinWindow(page)).toBe(true);
    await openPage(page, `/editor/${DRAFT_ID}?tab=questions`);
    await expect(
      page.getByRole("textbox", { name: "Treść pytania" }),
    ).toBeVisible();
    expect(await isWithinWindow(page)).toBe(true);
  });

  test("Scenario: An author edits a draft on a phone", async ({ page }) => {
    // Given a phone
    await page.setViewportSize(PHONE_VIEWPORT);

    // When the author opens a draft
    await openDraft(page, DRAFT_ID);

    // Then sending is in the bar at the bottom and nothing scrolls sideways
    const send = page.getByRole("button", { name: "Wyślij do sprawdzenia" });
    await expect(send).toBeDisabled();
    const box = await send.boundingBox();
    expect((box?.y ?? 0) + (box?.height ?? 0)).toBeGreaterThan(
      PHONE_VIEWPORT.height - 80,
    );
    expect(await isWithinWindow(page)).toBe(true);

    // And at the very end of the page the footer is not under the bar
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const footer = await page.locator("footer").last().boundingBox();
    const barTop = await send.evaluate((button) => {
      let bar: HTMLElement | null = button;

      while (bar && getComputedStyle(bar).position !== "fixed") {
        bar = bar.parentElement;
      }

      return bar?.getBoundingClientRect().top ?? 0;
    });
    expect(
      Math.round((footer?.y ?? 0) + (footer?.height ?? 0)),
    ).toBeLessThanOrEqual(Math.round(barTop));
  });
});
