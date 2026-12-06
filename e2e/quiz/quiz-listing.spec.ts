import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";

startWithDecidedConsent();

const LIST_PATH = "/quizzes";
const HEADING = "Wszystkie quizy";
const QUIZ_COUNT = "13 quizów";
const ALL_TAB = "Wszystkie";
// Every quiz of the catalogue, the most popular first.
const ALL_QUIZZES = [
  "Quiz Prezydencki 2025",
  "Quiz Tożsamościowy",
  "Eurowyborczy 2024",
  "Warszawski Radar Wyborczy",
  "Wyborczy 2023",
  "Filozoficzny",
  "Polskie Lata 90.",
  "Kraje starożytne",
  "Test preferencji muzycznych",
  "600+ pytań",
  "2137values",
  "Polityka USA",
  "Test męskości",
];
const SEARCH = "lata";
const SEARCH_RESULT = "Polskie Lata 90.";
const ALL_QUIZZES_TILE = /^Wszystkie quizy/;
const FILTERS = "Filtry";
const IDENTITY_FILTER = /^Tożsamość/;
const IDENTITY_CHIP = "Usuń filtr Wynik: Tożsamość";
const IDENTITY_QUIZZES = ["Quiz Tożsamościowy"];
const MISSING_SEARCH = "kompas gospodarczy";
const CLEAR_ALL = "Wyczyść wyszukiwanie i filtry";
// What React reports when the first render in the browser differs from the
// prerendered HTML; a production build reports it by number.
const HYDRATION_ERROR = /hydrat|Minified React error #(418|423|425)/i;
const WIDE_WINDOW = { width: 1280, height: 900 };
const NARROW_WINDOW = { width: 360, height: 740 };

// The quizzes of the list in their order: each card is one link, named by
// its quiz.
const expectListedQuizzes = async (page: Page, quizzes: string[]) => {
  const cards = page
    .getByRole("tabpanel", { name: ALL_TAB })
    .locator('a[href^="/quizzes/"]');

  await expect(cards).toHaveCount(quizzes.length);
  for (const [index, name] of quizzes.entries()) {
    await expect(cards.nth(index)).toHaveAccessibleName(name);
  }
};

test.describe("Feature: The list of all quizzes", () => {
  test("Scenario: A visitor opens all quizzes from the home page with a search", async ({
    page,
  }) => {
    const main = page.getByRole("main");

    await test.step(`Given a user searched for "${SEARCH}" on the home page`, async () => {
      await page.setViewportSize(WIDE_WINDOW);
      await openPage(page, "/");
      await main.getByRole("searchbox", { name: "Szukaj" }).fill(SEARCH);
      await expect(page).toHaveURL(`/?q=${SEARCH}`);
    });

    await test.step("When they open the tile of all quizzes", async () => {
      await main.getByRole("link", { name: ALL_QUIZZES_TILE }).click();
    });

    await test.step("Then the list of all quizzes holds the same search and only its match", async () => {
      await expect(page).toHaveURL(`${LIST_PATH}?q=${SEARCH}`);
      await expect(
        main.getByRole("heading", { level: 1, name: HEADING }),
      ).toBeVisible();
      await expect(main.getByRole("searchbox", { name: "Szukaj" })).toHaveValue(
        SEARCH,
      );
      await expectListedQuizzes(page, [SEARCH_RESULT]);
    });

    await test.step('And the header marks "Quizy" as the current page', async () => {
      await expect(
        page
          .getByRole("banner")
          .getByRole("link", { name: "Quizy", exact: true }),
      ).toHaveAttribute("aria-current", "page");
    });
  });

  test("Scenario: A visitor filters all quizzes and takes the filter back", async ({
    page,
  }) => {
    const main = page.getByRole("main");

    await test.step("Given a user opens the list of all quizzes", async () => {
      await page.setViewportSize(WIDE_WINDOW);
      await openPage(page, LIST_PATH);
    });

    await test.step("Then every quiz is listed, the most popular first, under the count of all quizzes", async () => {
      await expect(main.getByText(QUIZ_COUNT, { exact: true })).toBeVisible();
      await expectListedQuizzes(page, ALL_QUIZZES);
    });

    await test.step("When they choose a result kind in the filters", async () => {
      await main.getByRole("button", { name: FILTERS }).click();
      await main
        .getByRole("group", { name: FILTERS })
        .getByRole("button", { name: IDENTITY_FILTER })
        .click();
      await main.getByRole("button", { name: /^Pokaż/ }).click();
    });

    await test.step("Then the address holds it, a chip names it and only its quizzes are listed", async () => {
      await expect(page).toHaveURL(`${LIST_PATH}?wynik=identity`);
      await expect(
        main.getByRole("button", { name: IDENTITY_CHIP }),
      ).toBeVisible();
      await expectListedQuizzes(page, IDENTITY_QUIZZES);
    });

    await test.step("When they remove the chip", async () => {
      await main.getByRole("button", { name: IDENTITY_CHIP }).click();
    });

    await test.step("Then the address is plain again and every quiz is listed", async () => {
      await expect(page).toHaveURL(LIST_PATH);
      await expect(
        main.getByRole("button", { name: IDENTITY_CHIP }),
      ).toHaveCount(0);
      await expectListedQuizzes(page, ALL_QUIZZES);
    });
  });

  test("Scenario: A visitor types a search of two words that finds nothing and clears it", async ({
    page,
  }) => {
    const main = page.getByRole("main");

    await test.step("Given a user opens the list of all quizzes", async () => {
      await page.setViewportSize(WIDE_WINDOW);
      await openPage(page, LIST_PATH);
    });

    await test.step(`When they type "${MISSING_SEARCH}" key by key`, async () => {
      await main
        .getByRole("searchbox", { name: "Szukaj" })
        .pressSequentially(MISSING_SEARCH);
    });

    await test.step("Then the field keeps both words and the empty state quotes them", async () => {
      await expect(main.getByRole("searchbox", { name: "Szukaj" })).toHaveValue(
        MISSING_SEARCH,
      );
      await expect(
        main.getByRole("heading", {
          name: `Nie znaleźliśmy quizu „${MISSING_SEARCH}”`,
        }),
      ).toBeVisible();
    });

    await test.step("When they clear the search and the filters", async () => {
      await main.getByRole("button", { name: CLEAR_ALL }).click();
    });

    await test.step("Then the address is plain again and every quiz is listed", async () => {
      await expect(page).toHaveURL(LIST_PATH);
      await expect(main.getByRole("searchbox", { name: "Szukaj" })).toHaveValue(
        "",
      );
      await expectListedQuizzes(page, ALL_QUIZZES);
    });
  });

  test("Scenario: A visitor opens the list with a filter in its address", async ({
    page,
  }) => {
    const errors: string[] = [];

    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));

    await test.step("Given a user opens a link to the list narrowed to a result kind", async () => {
      await page.setViewportSize(WIDE_WINDOW);
      await openPage(page, `${LIST_PATH}?wynik=identity`);
    });

    await test.step("Then the chip names the filter, only its quizzes are listed and the page came to life without a hydration error", async () => {
      await expect(
        page.getByRole("main").getByRole("button", { name: IDENTITY_CHIP }),
      ).toBeVisible();
      await expectListedQuizzes(page, IDENTITY_QUIZZES);
      expect(errors.filter((error) => HYDRATION_ERROR.test(error))).toEqual([]);
    });
  });

  test("Scenario: A visitor sees all quizzes in a narrow window", async ({
    page,
  }) => {
    await test.step("Given a user opens the list of all quizzes on a phone", async () => {
      await page.setViewportSize(NARROW_WINDOW);
      await openPage(page, LIST_PATH);
    });

    await test.step("Then every quiz is listed and the page does not scroll sideways", async () => {
      await expectListedQuizzes(page, ALL_QUIZZES);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
    });
  });

  test("Scenario: A crawler reads the list of all quizzes without running scripts", async ({
    request,
  }) => {
    let html = "";

    await test.step("When a crawler reads /quizzes", async () => {
      const response = await request.get(LIST_PATH);

      expect(response.status()).toBe(200);
      html = await response.text();
    });

    await test.step("Then it gets the heading, the canonical address and a link to every quiz", async () => {
      expect(html).toContain(`${HEADING}</h1>`);
      expect(html).toMatch(/rel="canonical" href="https?:\/\/[^"]+\/quizzes"/);
      expect(new Set(html.match(/href="\/quizzes\/[^"/?#]+"/g)).size).toBe(
        ALL_QUIZZES.length,
      );
    });
  });
});
