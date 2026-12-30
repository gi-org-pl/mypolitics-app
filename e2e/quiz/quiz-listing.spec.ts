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
  ALL_TOPICS,
  chooseInMenu,
  chooseSort,
  expectChosenSort,
  expectChosenTopic,
  expectListedQuizzes as expectQuizzesOfList,
  expectToolbarShowsNarrowing,
  getListedQuizCards,
  getMenu,
  getSearchField,
  getTopic,
  NARROWING,
  narrowQuizList,
  pressInMenu,
  typeSearch,
} from "./quizListToolbar";

startWithDecidedConsent();

const LIST_PATH = "/quizzes";
const HEADING = "Quizy";
const EMPTY_HEADING = "Nie ma tu jeszcze żadnego quizu";
const QUIZ_COUNT = "Pasuje 14 quizów";
// Every quiz of the catalogue in the recommended order: the quiz of the hero,
// the featured ones, then the others.
const ALL_QUIZZES = [
  "Quiz Tożsamościowy",
  "Quiz Prezydencki 2025",
  "Polskie Lata 90.",
  "Wyborczy 2023",
  "Orientacja seksualna",
  "Eurowyborczy 2024",
  "Filozoficzny",
  "600+ pytań",
  "Test preferencji muzycznych",
  "Test męskości",
  "2137values",
  "Warszawski Radar Wyborczy",
  "Kraje starożytne",
  "Polityka USA",
];
const RECOMMENDED = "Polecane";
const POPULAR = "Najpopularniejsze";
// The same quizzes, the most popular first.
const POPULAR_QUIZZES = [
  "Wyborczy 2023",
  "Quiz Prezydencki 2025",
  "Orientacja seksualna",
  "Quiz Tożsamościowy",
  "Eurowyborczy 2024",
  "Filozoficzny",
  "600+ pytań",
  "Test preferencji muzycznych",
  "Polskie Lata 90.",
  "Test męskości",
  "2137values",
  "Warszawski Radar Wyborczy",
  "Kraje starożytne",
  "Polityka USA",
];
const RESULT_MENU = "Wynik";
const IDENTITY = "Tożsamość";
const IDENTITY_QUIZZES = ["Quiz Tożsamościowy"];
const HISTORY = "Historia";
const HISTORY_QUIZZES = ["Polskie Lata 90.", "Kraje starożytne"];
const WORLD = "Świat";
const WORLD_QUIZZES = ["Polityka USA"];
const ELECTIONS = "Wybory";
const ELECTION_QUIZZES = [
  "Quiz Prezydencki 2025",
  "Wyborczy 2023",
  "Eurowyborczy 2024",
  "Warszawski Radar Wyborczy",
];
// Links shared while the lists had tabs and a quiz finder, and what they
// lead to now.
const EARLIER_LINKS = [
  { search: "category=electoral", topic: ELECTIONS, quizzes: ELECTION_QUIZZES },
  { search: "category=social", topic: ALL_TOPICS, quizzes: ALL_QUIZZES },
  { search: "finder=world.party.short", topic: WORLD, quizzes: WORLD_QUIZZES },
  { search: "finder=any.any.any", topic: ALL_TOPICS, quizzes: ALL_QUIZZES },
];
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

const expectListedQuizzes = (page: Page, quizzes: string[]) =>
  expectQuizzesOfList(page.getByRole("main"), quizzes);

test.describe("Feature: The list of all quizzes", () => {
  for (const window of HAPPY_PATH_WINDOWS) {
    test(`Scenario: A visitor narrows all quizzes and keeps them on reload (${window.label})`, async ({
      page,
    }) => {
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

      await test.step("When they reload the page", async () => {
        await page.reload();
      });

      await test.step("Then every control still shows the choice and the same quizzes are listed", async () => {
        await expectToolbarShowsNarrowing(page, window);
        await expectListedQuizzes(page, NARROWING.quizzes);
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

    await test.step("Then every quiz is listed in the recommended order, and a screen reader hears how many", async () => {
      await expect(main.getByRole("status")).toHaveText(QUIZ_COUNT);
      await expectListedQuizzes(page, ALL_QUIZZES);
    });

    await test.step("When they choose a result kind in its menu", async () => {
      await chooseInMenu(page, RESULT_MENU, IDENTITY);
    });

    await test.step("Then the address and the menu hold it and only its quizzes are listed", async () => {
      await expect(page).toHaveURL(`${LIST_PATH}?result=identity`);
      await expect(getMenu(page, RESULT_MENU, IDENTITY)).toBeVisible();
      await expectListedQuizzes(page, IDENTITY_QUIZZES);
    });

    await test.step("When they press the same option again", async () => {
      await pressInMenu(page, RESULT_MENU, IDENTITY);
    });

    await test.step("Then the address is plain again and every quiz is listed", async () => {
      await expect(page).toHaveURL(LIST_PATH);
      await expectListedQuizzes(page, ALL_QUIZZES);
    });
  });

  test("Scenario: A visitor orders all quizzes by popularity and goes back to the recommended order", async ({
    page,
  }) => {
    await test.step("Given a user opens the list of all quizzes", async () => {
      await page.setViewportSize(LAPTOP_WINDOW.size);
      await openPage(page, LIST_PATH);
      await expectChosenSort(
        page,
        LAPTOP_WINDOW,
        RECOMMENDED,
        `Sortuj: ${RECOMMENDED}`,
      );
    });

    await test.step("When they order it by popularity", async () => {
      await chooseSort(page, LAPTOP_WINDOW, POPULAR);
    });

    await test.step("Then the address holds the order and the most popular quizzes come first, also after a reload", async () => {
      await expect(page).toHaveURL(`${LIST_PATH}?sort=popular`);
      await expectListedQuizzes(page, POPULAR_QUIZZES);
      await page.reload();
      await expectListedQuizzes(page, POPULAR_QUIZZES);
    });

    await test.step("When they choose the recommended order", async () => {
      await chooseSort(page, LAPTOP_WINDOW, RECOMMENDED);
    });

    await test.step("Then the address is plain again and the quizzes put forward come first", async () => {
      await expect(page).toHaveURL(LIST_PATH);
      await expectListedQuizzes(page, ALL_QUIZZES);
    });
  });

  test("Scenario: A visitor narrows all quizzes to a topic", async ({
    page,
  }) => {
    await test.step("Given a user opens the list of all quizzes", async () => {
      await page.setViewportSize(LAPTOP_WINDOW.size);
      await openPage(page, LIST_PATH);
      await expectChosenTopic(page, ALL_TOPICS);
    });

    await test.step("When they choose a topic", async () => {
      await getTopic(page, HISTORY).click();
    });

    await test.step("Then the address holds it and only its quizzes are listed", async () => {
      await expect(page).toHaveURL(`${LIST_PATH}?topic=history`);
      await expectChosenTopic(page, HISTORY);
      await expectListedQuizzes(page, HISTORY_QUIZZES);
    });

    await test.step("When they choose another topic with the keyboard", async () => {
      await getTopic(page, WORLD).focus();
      await page.keyboard.press("Enter");
    });

    await test.step("Then it takes the place of the first one and keeps the focus", async () => {
      await expect(page).toHaveURL(`${LIST_PATH}?topic=world`);
      await expectChosenTopic(page, WORLD);
      await expect(getTopic(page, WORLD)).toBeFocused();
      await expectListedQuizzes(page, WORLD_QUIZZES);
    });

    await test.step("When they go back to all topics", async () => {
      await getTopic(page, ALL_TOPICS).click();
    });

    await test.step("Then the address is plain again and every quiz is listed", async () => {
      await expect(page).toHaveURL(LIST_PATH);
      await expectListedQuizzes(page, ALL_QUIZZES);
    });
  });

  for (const { search, topic, quizzes } of EARLIER_LINKS) {
    test(`Scenario: A visitor opens a link shared from an earlier version (${search})`, async ({
      page,
    }) => {
      await test.step("When a user opens the link", async () => {
        await page.setViewportSize(LAPTOP_WINDOW.size);
        await openPage(page, `${LIST_PATH}?${search}`);
      });

      await test.step(`Then the topic "${topic}" is chosen and its quizzes are listed`, async () => {
        await expectChosenTopic(page, topic);
        await expectListedQuizzes(page, quizzes);
      });
    });
  }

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

    await test.step("Then the menu names the filter, only its quizzes are listed and the page came to life without a hydration error", async () => {
      await expect(getMenu(page, RESULT_MENU, IDENTITY)).toBeVisible();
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
      await expect(getListedQuizCards(page.getByRole("main"))).toHaveCount(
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
