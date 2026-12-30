import { expect, type Locator, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";

startWithDecidedConsent();

// The name of a quiz in a list on a phone: a line breaks between its words
// and never inside one, however long the word is.

const PATHS = ["/quizzes", "/"];
const FITTING_WIDTH = 390;
const WIDTHS = [320, 344, 360, 375, FITTING_WIDTH];
const HEIGHT = 740;
const LIST_ADDRESS = /\/v1\/survey\?/;
// A word a little wider than the narrowest row, capitals, and the longest
// words of the subject.
const LONG_NAMES = [
  "Quiz Tożsamościowy obywateli",
  "Test Socjaldemokratyczny",
  "PROGRAMOWANIE PAŃSTWA",
  "Spór konstytucjonalistyczny",
  "Samorządowo-parlamentarny",
];
// The size of a row's title, which a name keeps while its words fit.
const TITLE_SIZE = "16px";

// The quizzes with these names, the most popular of the list, so that the
// home page shows them too.
const longNamedQuizzes = LONG_NAMES.map((title, index) => ({
  id: `5d0e8a52-3f3b-4c68-9d0c-00000000000${index}`,
  title,
  description: null,
  imageUrl: null,
  questionCount: 17,
  orientations: [],
  tags: ["listing"],
  slugs: [`long-name-${index}`],
  project: {
    id: `8f1c2d3e-4b5a-4697-8899-00000000000${index}`,
    totalSolvedSurveys: 1_000_000 + index,
  },
}));

const listLongNames = (page: Page) =>
  page.route(LIST_ADDRESS, async (route) => {
    const response = await route.fetch();

    await route.fulfill({
      response,
      json: [...(await response.json()), ...longNamedQuizzes],
    });
  });

// The parts of the names that stand on more than one line, although a line
// cannot break in them: a hyphen ends a part.
const getBrokenWords = (headings: Locator) =>
  headings.evaluateAll((elements) =>
    elements.flatMap((element) => {
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      const broken: string[] = [];

      while (walker.nextNode()) {
        const node = walker.currentNode;

        for (const word of (node.nodeValue ?? "").matchAll(/[^\s-]+-?/g)) {
          const range = document.createRange();

          range.setStart(node, word.index);
          range.setEnd(node, word.index + word[0].length);

          const lines = new Set(
            Array.from(range.getClientRects(), ({ top }) => Math.round(top)),
          );

          if (lines.size > 1) {
            broken.push(word[0]);
          }
        }
      }

      return broken;
    }),
  );

test.describe("Feature: Long names of quizzes on a phone", () => {
  for (const path of PATHS) {
    test(`Scenario: No name breaks inside a word (${path})`, async ({
      page,
    }) => {
      const cards = page
        .getByRole("main")
        .getByRole("heading")
        .filter({ has: page.locator('a[href^="/quizzes/"]') });

      await test.step("Given the list has quizzes with very long words in their names", async () => {
        await listLongNames(page);
        await page.setViewportSize({ width: WIDTHS[0], height: HEIGHT });
        await openPage(page, path);
        for (const name of LONG_NAMES) {
          await expect(cards.filter({ hasText: name })).toBeVisible();
        }
      });

      for (const width of WIDTHS) {
        await test.step(`Then at ${width} px every word stands on one line and the page is not wider than the window`, async () => {
          await page.setViewportSize({ width, height: HEIGHT });
          expect(await getBrokenWords(cards)).toEqual([]);
          expect(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
          ).toBe(true);
        });
      }

      await test.step(`And at ${FITTING_WIDTH} px a name whose words fit keeps the size of the title`, async () => {
        await expect(cards.getByText(LONG_NAMES[0], { exact: true })).toHaveCSS(
          "font-size",
          TITLE_SIZE,
        );
      });
    });
  }
});
