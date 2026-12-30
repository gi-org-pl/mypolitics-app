import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import {
  HAPPY_PATH_WINDOWS,
  LAPTOP_WINDOW,
  PHONE_WINDOW,
} from "../layout/windows";
import { mockEmptyQuizList } from "./mockEmptyQuizList";
import {
  expectListedQuizzes as expectQuizzesOfTab,
  expectToolbarShowsNarrowing,
  FILTERS,
  getListedQuizCards,
  getSearchField,
  NARROWING,
  narrowQuizList,
  typeSearch,
} from "./quizListToolbar";

startWithDecidedConsent();

const LIST_PATH = "/quizzes";
const HEADING = "Wszystkie quizy";
const EMPTY_HEADING = "Nie ma tu jeszcze żadnego quizu";
const QUIZ_COUNT = "14 quizów";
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
  "Orientacja seksualna",
  "600+ pytań",
  "2137values",
  "Polityka USA",
  "Test męskości",
];
const IDENTITY_FILTER = /^Tożsamość/;
const IDENTITY_CHIP = "Usuń filtr Wynik: Tożsamość";
const IDENTITY_QUIZZES = ["Quiz Tożsamościowy"];
const HISTORY_FILTER = /^Historia/;
const HISTORY_CHIP = "Usuń filtr Temat: Historia";
const HISTORY_QUIZZES = ["Polskie Lata 90.", "Kraje starożytne"];
const MISSING_SEARCH = "kompas gospodarczy";
const CLEAR_ALL = "Wyczyść wyszukiwanie i filtry";
// A quiz the lists do not have: what the API's list says of it, and what only
// the quiz itself does.
const NEW_QUIZ = {
  id: "5d0e8a52-3f3b-4c68-9d0c-6a1f2b7c9e10",
  title: "Test na kraje Azji",
  description: null,
  imageUrl: null,
  questionCount: 17,
  orientations: [],
  tags: ["listing"],
  slugs: ["kraje-azji"],
  project: {
    id: "8f1c2d3e-4b5a-4697-8899-aabbccddeeff",
    totalSolvedSurveys: 0,
  },
};
const NEW_QUIZ_DETAILS = {
  orientations: [],
  averageFinishTime: 4,
  createdAt: "2026-12-23T08:00:00.000Z",
};
const LIST_ADDRESS = /\/v1\/survey\?/;
// What React reports when the first render in the browser differs from the
// prerendered HTML; a production build reports it by number.
const HYDRATION_ERROR = /hydrat|Minified React error #(418|423|425)/i;

// The quizzes of the list in their order, under the tab of all quizzes.
const expectListedQuizzes = (page: Page, quizzes: string[]) =>
  expectQuizzesOfTab(page, ALL_TAB, quizzes);

test.describe("Feature: The list of all quizzes", () => {
  for (const window of HAPPY_PATH_WINDOWS) {
    test(`Scenario: A visitor narrows all quizzes and keeps them on reload (${window.label})`, async ({
      page,
    }) => {
      const main = page.getByRole("main");

      await test.step(`Given a user opens the list of all quizzes on a ${window.name}`, async () => {
        await page.setViewportSize(window.size);
        await openPage(page, LIST_PATH);
      });

      // On a phone the header's links are in its menu.
      if (!window.isPhone) {
        await test.step('Then the header marks "Quizy" as the current page', async () => {
          await expect(
            page
              .getByRole("banner")
              .getByRole("link", { name: "Quizy", exact: true }),
          ).toHaveAttribute("aria-current", "page");
        });
      }

      await narrowQuizList(page, window, LIST_PATH);

      await test.step("And a chip names each chosen filter", async () => {
        for (const name of NARROWING.chips) {
          await expect(main.getByRole("button", { name })).toBeVisible();
        }
      });

      await test.step("When they reload the page", async () => {
        await page.reload();
      });

      await test.step("Then every control still shows the choice and the same quizzes are listed", async () => {
        await expectToolbarShowsNarrowing(page, window);
        for (const name of NARROWING.chips) {
          await expect(main.getByRole("button", { name })).toBeVisible();
        }
        await expectQuizzesOfTab(page, NARROWING.tab, NARROWING.quizzes);
      });
    });
  }

  test("Scenario: A visitor filters all quizzes and takes the filter back", async ({
    page,
  }) => {
    const main = page.getByRole("main");

    await test.step("Given a user opens the list of all quizzes", async () => {
      await page.setViewportSize(LAPTOP_WINDOW.size);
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
      await expect(page).toHaveURL(`${LIST_PATH}?result=identity`);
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

  test("Scenario: A visitor narrows all quizzes to a topic", async ({
    page,
  }) => {
    const main = page.getByRole("main");

    await test.step("Given a user opens the list of all quizzes", async () => {
      await page.setViewportSize(LAPTOP_WINDOW.size);
      await openPage(page, LIST_PATH);
    });

    await test.step("When they choose a topic in the filters", async () => {
      await main.getByRole("button", { name: FILTERS }).click();
      await main
        .getByRole("group", { name: FILTERS })
        .getByRole("button", { name: HISTORY_FILTER })
        .click();
      await main.getByRole("button", { name: /^Pokaż/ }).click();
    });

    await test.step("Then the address holds it, a chip names it and only the quizzes of the topic are listed", async () => {
      await expect(page).toHaveURL(`${LIST_PATH}?topic=history`);
      await expect(
        main.getByRole("button", { name: HISTORY_CHIP }),
      ).toBeVisible();
      await expectListedQuizzes(page, HISTORY_QUIZZES);
    });
  });

  test("Scenario: A visitor types a search of two words that finds nothing and clears it", async ({
    page,
  }) => {
    const main = page.getByRole("main");

    await test.step("Given a user opens the list of all quizzes", async () => {
      await page.setViewportSize(LAPTOP_WINDOW.size);
      await openPage(page, LIST_PATH);
    });

    await test.step(`When they type "${MISSING_SEARCH}" key by key`, async () => {
      await typeSearch(page, MISSING_SEARCH);
    });

    await test.step("Then the field keeps both words and the empty state quotes them", async () => {
      await expect(getSearchField(page)).toHaveValue(MISSING_SEARCH);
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
      await expect(getSearchField(page)).toHaveValue("");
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
      await page.setViewportSize(LAPTOP_WINDOW.size);
      await openPage(page, `${LIST_PATH}?result=identity`);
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
      await page.setViewportSize(PHONE_WINDOW.size);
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

  test("Scenario: A visitor sees a quiz published after the site was built", async ({
    page,
  }) => {
    const card = page
      .getByRole("main")
      .getByRole("link", { name: NEW_QUIZ.title });

    await test.step("Given the API lists a quiz the site was built without", async () => {
      await page.route(LIST_ADDRESS, async (route) => {
        const response = await route.fetch();
        const quizzes = await response.json();

        await route.fulfill({ response, json: [...quizzes, NEW_QUIZ] });
      });
    });

    await test.step("When a user opens the list of all quizzes and the quiz itself cannot be read", async () => {
      const refused = page.waitForResponse(
        (response) =>
          response.url().includes(NEW_QUIZ.id) && response.status() === 404,
      );

      await page.setViewportSize(LAPTOP_WINDOW.size);
      await openPage(page, LIST_PATH);
      await refused;
    });

    await test.step("Then every quiz is listed, the new one with what the list says of it", async () => {
      await expect(card).toHaveAccessibleDescription("17 pytań");
      await expect(card).toHaveAttribute("href", "/quizzes/kraje-azji");
      await expect(getListedQuizCards(page, ALL_TAB)).toHaveCount(
        ALL_QUIZZES.length + 1,
      );
    });

    await test.step("When they open the list again and the quiz can be read, then its card says the time too", async () => {
      await page.route(`**/v1/survey/${NEW_QUIZ.id}?*`, (route) =>
        route.fulfill({
          json: { ...NEW_QUIZ, ...NEW_QUIZ_DETAILS },
          headers: { "access-control-allow-origin": "*" },
        }),
      );
      await page.reload();
      await expect(card).toHaveAccessibleDescription(/^17 pytań\s*ok\. 4 min$/);
    });
  });

  test("Scenario: The site has no quiz to show", async ({ page }) => {
    const main = page.getByRole("main");
    const quizLinks = main.locator('a[href^="/quizzes/"]');

    await test.step("Given the API lists no quiz", async () => {
      await mockEmptyQuizList(page);
    });

    await test.step("When a user opens the list of all quizzes, then it says so and offers no filters", async () => {
      await page.setViewportSize(LAPTOP_WINDOW.size);
      await openPage(page, LIST_PATH);
      await expect(
        main.getByRole("heading", { name: EMPTY_HEADING }),
      ).toBeVisible();
      await expect(main.getByRole("searchbox")).toHaveCount(0);
      await expect(quizLinks).toHaveCount(0);
    });

    await test.step("When they open the home page, then it has one main heading and no quiz", async () => {
      await openPage(page, "/");
      await expect(
        main.getByRole("region", { name: "Wyróżnione" }),
      ).toHaveCount(0);
      await expect(quizLinks).toHaveCount(0);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    });

    await test.step("When they open the address of the main quiz, then it leads to the list", async () => {
      await openPage(page, "/quizzes/mypolitics");
      await expect(page).toHaveURL(LIST_PATH);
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
