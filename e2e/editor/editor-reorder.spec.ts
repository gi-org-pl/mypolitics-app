import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { DRAFT_ID, draftWithItems } from "./draft.fixture";
import { dragTo } from "./dragTo";
import { seedDrafts } from "./seedDrafts";

startWithDecidedConsent();

// The draft of the other scenarios with a second axis, its ends empty.
const draft = {
  ...draftWithItems,
  axes: [
    ...draftWithItems.axes,
    {
      id: "00000000-0000-4000-8000-00000000e0f2",
      kind: "regular",
      position: 1,
      categoryId: null,
      sides: { start: [], end: [] },
      config: [],
      copies: [{ key: "name", lang: "pl", value: "Budżet" }],
    },
  ],
};

const open = async (page: Page, search = "") => {
  await openPage(page, "/editor/not-a-draft");
  await seedDrafts(page, [draft]);
  await openPage(page, `/editor/${DRAFT_ID}${search}`);
};

const grip = (page: Page, label: string) =>
  page.getByRole("button", { name: `Przeciągnij: ${label}`, exact: true });

// The words of a screen reader say where the dragged item is.
const expectOver = (page: Page, label: string, over: string) =>
  expect(page.getByText(`${label} nad: ${over}.`, { exact: true })).toHaveCount(
    1,
  );

// The drag listens to the keys only from a timer set at its start, so a key
// pressed before that timer would be lost.
const pickUp = async (page: Page, label: string) => {
  await grip(page, label).press("Space");
  await expectOver(page, label, label);
  await page.evaluate(() => new Promise((resolve) => setTimeout(resolve)));
};

const questionText = (page: Page, number: number) =>
  page
    .getByRole("group", { name: `Pytanie ${number}`, exact: true })
    .getByRole("textbox", { name: "Treść pytania", exact: true });

const axisNames = (page: Page) =>
  page
    .getByRole("region", { name: "Osie" })
    .getByRole("group", { name: /^Oś:/ })
    .evaluateAll((axes) => axes.map((axis) => axis.getAttribute("aria-label")));

test.describe("Feature: The order of questions and axes", () => {
  // Tall enough for everything to be in view: nothing scrolls during a drag.
  test.use({ viewport: { width: 1440, height: 2000 } });

  const FIRST = /^Centrum miasta/;
  const THIRD = /^Połowę inwestycji/;

  // Given a draft with three questions, the second one open
  test.describe("Rule: Questions move past an open one", () => {
    test.beforeEach(async ({ page }) => {
      await open(page, "?tab=questions");
      await page
        .getByRole("button", { name: "Pytanie 2", exact: true })
        .click();
      await expect(
        page.getByRole("textbox", { name: "Treść odpowiedzi", exact: true }),
      ).toHaveCount(2);
    });

    test("Scenario: An author drops a question on an answer of the open one", async ({
      page,
    }) => {
      // When the author drags the third question onto an answer of the second
      await dragTo(
        page,
        grip(page, "Pytanie 3"),
        page
          .getByRole("textbox", { name: "Treść odpowiedzi", exact: true })
          .first(),
      );

      // Then it is the second one
      await expect(questionText(page, 2)).toHaveValue(THIRD);
    });

    test("Scenario: An author moves questions with the keyboard", async ({
      page,
    }) => {
      // When the author moves the first question one place down
      await pickUp(page, "Pytanie 1");
      await page.keyboard.press("ArrowDown");

      // Then it is over the open question, not over one of its answers
      await expectOver(page, "Pytanie 1", "Pytanie 2");
      await page.keyboard.press("Space");
      await expect(questionText(page, 2)).toHaveValue(FIRST);

      // When the author moves the open question, now the first, back down
      await pickUp(page, "Pytanie 1");
      await page.keyboard.press("ArrowDown");

      // Then it goes below the shorter question after it
      await expectOver(page, "Pytanie 1", "Pytanie 2");
      await page.keyboard.press("Space");
      await expect(questionText(page, 1)).toHaveValue(FIRST);
    });
  });

  // Given a draft with two axes
  test.describe("Rule: Axes move past the ends of one another", () => {
    test.beforeEach(async ({ page }) => {
      await open(page);
      await expect
        .poll(() => axisNames(page))
        .toEqual(["Oś: Transport", "Oś: Budżet"]);
    });

    test("Scenario: An author drops an axis on an end of the next one", async ({
      page,
    }) => {
      // When the author drags the first axis onto the empty end of the second
      await dragTo(
        page,
        grip(page, "Transport"),
        page.getByRole("button", {
          name: "Dodaj orientację: Budżet · Lewa strona",
        }),
      );

      // Then the two have changed places
      await expect
        .poll(() => axisNames(page))
        .toEqual(["Oś: Budżet", "Oś: Transport"]);
    });

    test("Scenario: An author presses the arrow once more at the end of the list", async ({
      page,
    }) => {
      // When the author moves the first axis down and presses the arrow again
      await pickUp(page, "Transport");
      await page.keyboard.press("ArrowDown");
      await expectOver(page, "Transport", "Budżet");
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("Space");

      // Then it is still the last one
      await expect
        .poll(() => axisNames(page))
        .toEqual(["Oś: Budżet", "Oś: Transport"]);
    });
  });
});

test.describe("Feature: The order of axes where the page has to scroll", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  // Given a draft with two axes, the first one at the bottom of the window
  test("Scenario: An author moves an axis to a place out of view", async ({
    page,
  }) => {
    await open(page);
    await expect
      .poll(() => axisNames(page))
      .toEqual(["Oś: Transport", "Oś: Budżet"]);
    await grip(page, "Transport").evaluate((element) =>
      element.scrollIntoView({ block: "end" }),
    );

    // When the author moves it one place down with the keyboard
    await pickUp(page, "Transport");
    await page.keyboard.press("ArrowDown");

    // Then the page scrolls to the next place and the axis lands there
    await expectOver(page, "Transport", "Budżet");
    await page.keyboard.press("Space");
    await expect
      .poll(() => axisNames(page))
      .toEqual(["Oś: Budżet", "Oś: Transport"]);
  });
});
