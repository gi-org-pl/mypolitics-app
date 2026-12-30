import { expect, type Locator, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import {
  HAPPY_PATH_WINDOWS,
  LAPTOP_WINDOW,
  PHONE_WINDOW,
} from "../layout/windows";
import {
  ALL_QUIZZES_TILE,
  expectListedQuizzes,
  expectToolbarShowsNarrowing,
  FILTERS,
  getSearchField,
  getTab,
  NARROWING,
  narrowQuizList,
  TAB_LIST_NAME,
  typeSearch,
} from "../quiz/quizListToolbar";
import { mockSurveyApi } from "../survey/mockSurveyApi";
import { QUIZ_NAME } from "../survey/survey.fixture";
import { featuredSurveyFixture } from "../survey/survey-featured.fixture";

startWithDecidedConsent();

// The happy paths of the home page, in the order of its sections: the hero,
// the featured quizzes, the list of quizzes and its toolbar, the editor's
// section, the press, the wall of partners, the contact and the closing band.
// The quiz finder above the list has its own feature (../quiz/quiz-finder.spec.ts); the
// editor's section leads to the editor's landing pages
// (../editor-landing/editor-landing.spec.ts).

const HOME_PATH = "/";
const LIST_PATH = "/quizzes";
const HERO_QUIZ = "Quiz Tożsamościowy";
const HERO_START = "Rozpocznij quiz";
const HERO_START_ADDRESS = "/surveys/qt-2025";
const HERO_FACTS = ["102 pytania", "ok. 15 min"];
const SAMPLE_RESULT = "Przykładowy wynik";
// The two quizzes featured under the hero.
const FEATURED_SECTION = "Wyróżnione";
const FEATURED_QUIZZES = ["Quiz Prezydencki 2025", "Polskie Lata 90."];
const FEATURED_QUIZ_ADDRESS = "/quizzes/prezydencki2025";
// The grid shows the five most popular of the other quizzes; a tab or a
// search looks through every quiz.
const ALL_TAB = "Wszystkie";
const ELECTORAL_TAB = "Wyborcze";
const SOCIAL_TAB = "Społecznościowe";
const ALL_QUIZZES = [
  "Eurowyborczy 2024",
  "Warszawski Radar Wyborczy",
  "Wyborczy 2023",
  "Filozoficzny",
  "Kraje starożytne",
];
const ELECTORAL_QUIZZES = [
  "Quiz Prezydencki 2025",
  "Eurowyborczy 2024",
  "Warszawski Radar Wyborczy",
  "Wyborczy 2023",
];
const SOCIAL_QUIZZES = [
  "Quiz Tożsamościowy",
  "Filozoficzny",
  "Polskie Lata 90.",
  "Kraje starożytne",
  "Test preferencji muzycznych",
];
const LOGO_QUIZ = "Wyborczy 2023";
const LOGO_QUIZ_ADDRESS = "/quizzes/wyborczy-2023";
const SEARCH = "lata";
const SEARCH_RESULT = "Polskie Lata 90.";
// "Piszą o nas": six publications on a laptop, three on a phone, and all
// fourteen under "Wszystkie publikacje".
const PRESS_SECTION = "Piszą o nas";
const PRESS_MORE = "Wszystkie publikacje";
const PRESS_FIRST = "Latarnik wyborczy myPolitics";
const PRESS_FIRST_ADDRESS =
  "https://tvrepublika.pl/Polska/Test-preferencji-przed-II-tura-Wyborow-Prezydenckich-2025/189507";
const PRESS_COUNT = 14;
const PRESS_SHOWN_COUNT = { phone: 3, laptop: 6 };
// The wall of partners and media: six partners at first, and eighteen media
// on a laptop or nine on a phone; all thirty-three after "Pokaż wszystkie".
const WALL_SECTION = "Partnerzy i media";
const WALL_PARTNERS = "Współpracowaliśmy z";
const WALL_MEDIA = "Pisali i mówili o nas";
const WALL_MORE = "Pokaż wszystkie (33)";
const WALL_PARTNER = "Stowarzyszenie Demagog (otwiera się w nowej karcie)";
const WALL_SHOWN_COUNT = {
  phone: { partners: 6, media: 9 },
  laptop: { partners: 6, media: 18 },
};
const WALL_ALL_COUNT = { partners: 11, media: 22 };
const CONTACT_QUESTION = "Masz pytanie albo pomysł na współpracę?";
const CONTACT_LINK = "Napisz do nas (otwiera się w nowej karcie)";
const CONTACT_ADDRESS = "https://gi.org.pl/#kontakt";
const CLOSING_LINE = "Poznaj lepiej siebie i innych";
const TABLET_WINDOW = { width: 768, height: 1024 };
// Twice the regular gap between two tabs: more than that is a hole in the row.
const WIDEST_TAB_GAP = 16;
// The editor's section: one line, an example quiz for each group and the link
// to the editor's landing page. The examples take turns by themselves until
// the visitor chooses one.
const EDITOR_SECTION = "Zrób własny quiz";
const EDITOR_OPEN = "Zobacz, jak to działa";
const EDITOR_LANDING_PATH = "/create";
const EDITOR_LINE =
  "Zapytaj mieszkańców, klasę albo znajomych i sprawdźcie, kto gdzie stoi. Od zera albo z pomocą AI.";
const EDITOR_EXAMPLES = [
  { group: "Gmina", quiz: "Skąd energia dla naszej gminy?" },
  { group: "Klasa", quiz: "Kim jesteś w „Lalce”?" },
  { group: "Zespół", quiz: "Jaki z Ciebie wolontariusz?" },
  { group: "Znajomi", quiz: "Góry czy plaża?" },
];
const EDITOR_REPORT = "Raport z zebranych wyników";
// The widths the editor's section is checked at: the narrowest phone, a
// common phone and a laptop.
const EDITOR_WIDTHS = [320, 360, 1440];
// The steps of an example's story, and more of Playwright's clock than the
// story and the rest after it take. Each step lasts for more than two readings.
const EDITOR_STEPS = ["0", "1", "2", "3"];
const EDITOR_TURN_MS = 12_000;
const EDITOR_READING_MS = 500;

// Opens the home page and waits for the pictures it displays as well: one
// that arrives late moves everything below it, and a click made at that moment
// misses. A picture that is not displayed at this width is never downloaded,
// and a lazy one far below the window is not downloaded yet: the pictures of
// the quiz cards are fixed in size, so they move nothing.
const openHomePage = async (page: Page, path = HOME_PATH) => {
  await openPage(page, path);
  await expect
    .poll(() =>
      page.evaluate(() =>
        Array.from(document.images).every(
          (image) =>
            image.complete ||
            image.loading === "lazy" ||
            image.getClientRects().length === 0,
        ),
      ),
    )
    .toBe(true);
};

const isPageAsWideAsWindow = (page: Page) =>
  page.evaluate(
    () =>
      document.documentElement.scrollWidth <=
      document.documentElement.clientWidth,
  );

const getHeight = (locator: Locator) =>
  locator.evaluate((element) =>
    Math.round(element.getBoundingClientRect().height),
  );

// The examples of the editor's section that are on during one turn on
// Playwright's clock, and the steps of their stories. Each reading is one call
// to the page.
const watchEditorExamples = async (editor: Locator) => {
  const groups = new Set<string | null | undefined>();
  const steps = new Set<string | null | undefined>();

  for (let time = 0; time < EDITOR_TURN_MS; time += EDITOR_READING_MS) {
    await editor.page().clock.runFor(EDITOR_READING_MS);

    // While one example gives way to the next both are drawn, the new one
    // first.
    const [group, step] = await editor.evaluate((section) => [
      section.querySelector("[role=tab][aria-selected=true]")?.textContent,
      section
        .querySelector("[data-testid=home-editor-example]")
        ?.getAttribute("data-step"),
    ]);

    groups.add(group);
    steps.add(step);
  }

  return { groups: [...groups], steps: [...steps] };
};

const getEditorSection = (page: Page) =>
  page.getByRole("main").getByRole("region", { name: EDITOR_SECTION });

// Opens the home page with Playwright's clock in charge of time, and scrolls
// to the editor's section, whose example is drawn once it comes near.
const openEditorSection = async (page: Page) => {
  const editor = getEditorSection(page);

  await page.clock.install();
  await openHomePage(page);
  await editor.scrollIntoViewIfNeeded();
  await expect(editor.getByTestId("home-editor-example").first()).toBeVisible();
};

// A quiz card's one link, named by its quiz: the whole card, or its title
// stretched over the card.
const getQuizCard = (page: Page, name: string) =>
  page.getByRole("link", { name, exact: true });

// The item of a list that holds a quiz card, whichever element of the card
// the link is.
const getQuizCardItem = (page: Page, name: string) =>
  page.getByRole("listitem").filter({ has: getQuizCard(page, name) });

// How far the centre of the first and of the last orientation of a featured
// card's picture stands from the picture's left and right edges, in pixels:
// 0 when the picture cuts each of them at half.
const getOuterOrientationOffsets = (page: Page, name: string) =>
  getQuizCardItem(page, name).evaluate((item) => {
    const avatars = Array.from(
      item.querySelectorAll("[data-testid='orientation-avatar']"),
    );
    const picture = avatars[0]?.closest("[aria-hidden='true']");
    const box = picture?.getBoundingClientRect();
    const centres = avatars.map((avatar) => {
      const { left, width } = avatar.getBoundingClientRect();

      return left + width / 2;
    });
    const nearest = (edge: number) =>
      Math.min(...centres.map((centre) => Math.abs(centre - edge)));

    return box ? [nearest(box.left), nearest(box.right)] : [];
  });

const expectOuterOrientationsCutAtHalf = async (page: Page) => {
  for (const name of FEATURED_QUIZZES) {
    const offsets = await getOuterOrientationOffsets(page, name);

    expect(offsets).toHaveLength(2);
    for (const offset of offsets) expect(offset).toBeLessThan(1);
  }
};

// The distance between every two neighbouring tabs that stand in one row.
const getGapsBetweenTabsInARow = (page: Page) =>
  page.getByRole("tablist", { name: TAB_LIST_NAME }).evaluate((tabList) => {
    const boxes = Array.from(tabList.querySelectorAll("[role=tab]"), (tab) =>
      tab.getBoundingClientRect(),
    );

    return boxes
      .slice(1)
      .flatMap((box, index) =>
        Math.abs(box.top - boxes[index].top) < 1
          ? [box.left - boxes[index].right]
          : [],
      );
  });

// The quizzes of a tab's panel and the tile of all quizzes after them.
const expectQuizzesAndTile = async (
  page: Page,
  tabName: string,
  quizzes: string[],
) => {
  await expectListedQuizzes(page, tabName, quizzes);
  await expect(
    page
      .getByRole("tabpanel", { name: tabName })
      .getByRole("link", { name: ALL_QUIZZES_TILE }),
  ).toBeVisible();
};

test.describe("Feature: Home page", () => {
  for (const window of HAPPY_PATH_WINDOWS) {
    test(`Scenario: A visitor starts the identity quiz from the hero (${window.label})`, async ({
      page,
    }) => {
      const main = page.getByRole("main");

      await test.step(`Given a user opens the home page on a ${window.name}`, async () => {
        await mockSurveyApi(page);
        await page.setViewportSize(window.size);
        await openHomePage(page);
      });

      await test.step("Then the page opens with the hero of the identity quiz, its logo the one heading of level 1", async () => {
        await expect(main.getByRole("heading", { level: 1 })).toHaveCount(1);
        await expect(
          main.getByRole("heading", { level: 1, name: HERO_QUIZ }),
        ).toBeInViewport();
      });

      await test.step("And the hero shows the quiz's facts, an example result and its start, on the first screen", async () => {
        // The hero comes first; a card of the list may share a fact with it.
        for (const fact of HERO_FACTS) {
          await expect(
            main.getByText(fact, { exact: true }).first(),
          ).toBeAttached();
        }
        await expect(
          main.getByRole("figure", { name: SAMPLE_RESULT }),
        ).toBeAttached();
        await expect(
          main.getByRole("link", { name: HERO_START }),
        ).toBeInViewport();
      });

      await test.step("And the identity quiz has no card of its own further down", async () => {
        await expect(getQuizCard(page, HERO_QUIZ)).toHaveCount(0);
      });

      await test.step(`When they press "${HERO_START}"`, async () => {
        await main.getByRole("link", { name: HERO_START }).click();
      });

      await test.step("Then the questionnaire of the identity quiz opens at its start", async () => {
        // The API is answered by the quiz of the survey tests.
        await expect(page).toHaveURL(HERO_START_ADDRESS);
        await expect(
          page.getByRole("main").getByText(QUIZ_NAME, { exact: true }).last(),
        ).toBeVisible();
        await expect(
          page.getByRole("progressbar", { name: "Postęp quizu" }),
        ).toHaveAttribute("aria-valuenow", "0");
      });
    });
  }

  for (const window of HAPPY_PATH_WINDOWS) {
    test(`Scenario: A visitor opens a featured quiz (${window.label})`, async ({
      page,
    }) => {
      const featured = page
        .getByRole("main")
        .getByRole("region", { name: FEATURED_SECTION });

      await test.step(`Given a user opens the home page on a ${window.name}`, async () => {
        await mockSurveyApi(page, featuredSurveyFixture);
        // The featured rows stand still, so their places can be measured.
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.setViewportSize(window.size);
        await openHomePage(page);
      });

      await test.step("Then two quizzes are featured under the hero, each a link to its page, their outer orientations cut at half", async () => {
        await expect(featured.getByRole("link")).toHaveCount(
          FEATURED_QUIZZES.length,
        );
        await expect(getQuizCard(page, FEATURED_QUIZZES[0])).toHaveAttribute(
          "href",
          FEATURED_QUIZ_ADDRESS,
        );
        await expectOuterOrientationsCutAtHalf(page);
      });

      await test.step(`When they open "${FEATURED_QUIZZES[0]}"`, async () => {
        await getQuizCard(page, FEATURED_QUIZZES[0]).click();
      });

      await test.step("Then they are on the page of that quiz", async () => {
        await expect(page).toHaveURL(FEATURED_QUIZ_ADDRESS);
        await expect(
          page.getByRole("main").getByRole("heading", { level: 1 }),
        ).toBeVisible();
      });
    });
  }

  test(`Scenario: A visitor looks through the quizzes and opens one (${LAPTOP_WINDOW.label})`, async ({
    page,
  }) => {
    const main = page.getByRole("main");

    await test.step("Given a user opens the home page on a laptop", async () => {
      await mockSurveyApi(page);
      await page.setViewportSize(LAPTOP_WINDOW.size);
      await openHomePage(page);
    });

    await test.step("Then the five most popular other quizzes are under the tab of all quizzes, each card a link to its page, then the tile of all quizzes", async () => {
      await expect(getTab(page, ALL_TAB)).toHaveAttribute(
        "aria-selected",
        "true",
      );
      await expectQuizzesAndTile(page, ALL_TAB, ALL_QUIZZES);
      await expect(getQuizCard(page, LOGO_QUIZ)).toHaveAttribute(
        "href",
        LOGO_QUIZ_ADDRESS,
      );
      await expect(
        main.getByRole("link", { name: ALL_QUIZZES_TILE }),
      ).toHaveAttribute("href", LIST_PATH);
    });

    await test.step("And the controls of the toolbar stand in one row, 40 px high", async () => {
      // The search field is the pill around the input.
      const controls = [
        main.getByRole("search").locator(":scope > div").first(),
        getTab(page, ALL_TAB),
        main.getByRole("button", { name: FILTERS }),
        main.getByRole("button", { name: /^Sortuj:/ }),
      ];

      for (const control of controls) {
        expect(
          (await control.boundingBox())?.height,
          await control.evaluate((element) => element.outerHTML.slice(0, 80)),
        ).toBeCloseTo(40, 0);
      }
    });

    await test.step("When they open a quiz of the list", async () => {
      await getQuizCard(page, LOGO_QUIZ).click();
    });

    await test.step("Then they are on the page of that quiz", async () => {
      await expect(page).toHaveURL(LOGO_QUIZ_ADDRESS);
    });
  });

  test(`Scenario: A visitor looks through the quizzes and opens one (${PHONE_WINDOW.label})`, async ({
    page,
  }) => {
    await test.step("Given a user opens the home page on a phone", async () => {
      await mockSurveyApi(page);
      await page.setViewportSize(PHONE_WINDOW.size);
      await openHomePage(page);
    });

    await test.step("Then the page is as wide as the window", async () => {
      expect(await isPageAsWideAsWindow(page)).toBe(true);
    });

    await test.step("And the quiz tabs that share a row stand next to each other", async () => {
      const gaps = await getGapsBetweenTabsInARow(page);

      expect(gaps.length).toBeGreaterThan(0);
      expect(Math.max(...gaps)).toBeLessThan(WIDEST_TAB_GAP);
    });

    await test.step("And the five quizzes are rows of a list, then the tile of all quizzes", async () => {
      await expectQuizzesAndTile(page, ALL_TAB, ALL_QUIZZES);
    });

    await test.step("When they open the filters", async () => {
      await page.getByRole("button", { name: FILTERS }).click();
    });

    await test.step("Then the filters are a sheet that keeps the focus inside, with the order among them", async () => {
      const sheet = page.getByRole("dialog", { name: FILTERS });

      await expect(sheet).toBeFocused();
      await expect(sheet.getByRole("group", { name: "Sortuj" })).toBeVisible();
      await page.keyboard.press("Shift+Tab");
      await expect(sheet.getByRole("button", { name: /^Pokaż/ })).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(
        sheet.getByRole("button", { name: "Zamknij" }),
      ).toBeFocused();
    });

    await test.step("When they press Escape", async () => {
      await page.keyboard.press("Escape");
    });

    await test.step("Then the sheet is closed and the focus is back on Filtry", async () => {
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(page.getByRole("button", { name: FILTERS })).toBeFocused();
    });

    await test.step("When they open a quiz of the list", async () => {
      await getQuizCard(page, LOGO_QUIZ).click();
    });

    await test.step("Then they are on the page of that quiz", async () => {
      await expect(page).toHaveURL(LOGO_QUIZ_ADDRESS);
    });
  });

  test("Scenario: A visitor sees the toolbar on a tablet", async ({ page }) => {
    const main = page.getByRole("main");

    await test.step("Given a user opens the home page on a tablet", async () => {
      await page.setViewportSize(TABLET_WINDOW);
      await openHomePage(page);
    });

    await test.step("Then the search, Filtry and the order share a row and the tabs stand whole in the row under it", async () => {
      const search = await main
        .getByRole("search")
        .locator(":scope > div")
        .first()
        .boundingBox();
      const filters = await main
        .getByRole("button", { name: FILTERS })
        .boundingBox();
      const sort = await main
        .getByRole("button", { name: /^Sortuj:/ })
        .boundingBox();
      const tabList = await page
        .getByRole("tablist", { name: TAB_LIST_NAME })
        .boundingBox();

      expect(filters?.y).toBeCloseTo(search?.y ?? -1, 0);
      expect(sort?.y).toBeCloseTo(search?.y ?? -1, 0);
      for (const name of [ALL_TAB, ELECTORAL_TAB, SOCIAL_TAB]) {
        const tab = await getTab(page, name).boundingBox();

        expect(tab?.y ?? 0).toBeGreaterThan(
          (search?.y ?? 0) + (search?.height ?? 0),
        );
        expect((tab?.x ?? 0) + (tab?.width ?? 0)).toBeLessThanOrEqual(
          (tabList?.x ?? 0) + (tabList?.width ?? 0) + 0.5,
        );
      }
    });
  });

  test("Scenario: A visitor picks a kind of quizzes with the tabs", async ({
    page,
  }) => {
    await test.step("Given a user opens the home page", async () => {
      await page.setViewportSize(LAPTOP_WINDOW.size);
      await openHomePage(page);
      await expectQuizzesAndTile(page, ALL_TAB, ALL_QUIZZES);
    });

    await test.step("When they choose the electoral tab", async () => {
      await getTab(page, ELECTORAL_TAB).click();
    });

    await test.step("Then that tab is selected and only the electoral quizzes are listed", async () => {
      await expect(getTab(page, ELECTORAL_TAB)).toHaveAttribute(
        "aria-selected",
        "true",
      );
      await expect(getTab(page, ALL_TAB)).toHaveAttribute(
        "aria-selected",
        "false",
      );
      await expectQuizzesAndTile(page, ELECTORAL_TAB, ELECTORAL_QUIZZES);
    });

    await test.step("When they choose the social tab", async () => {
      await getTab(page, SOCIAL_TAB).click();
    });

    await test.step("Then only the social quizzes are listed", async () => {
      await expectQuizzesAndTile(page, SOCIAL_TAB, SOCIAL_QUIZZES);
    });

    await test.step("When they move back to the first tab with the keyboard", async () => {
      await getTab(page, SOCIAL_TAB).focus();
      await page.keyboard.press("Home");
    });

    await test.step("Then the tab of all quizzes has the focus and every quiz is listed again", async () => {
      await expect(getTab(page, ALL_TAB)).toBeFocused();
      await expect(getTab(page, ALL_TAB)).toHaveAttribute(
        "aria-selected",
        "true",
      );
      await expectQuizzesAndTile(page, ALL_TAB, ALL_QUIZZES);
    });

    await test.step("When they press the right arrow", async () => {
      await page.keyboard.press("ArrowRight");
    });

    await test.step("Then the electoral tab is selected and its quizzes are listed", async () => {
      await expect(getTab(page, ELECTORAL_TAB)).toBeFocused();
      await expectQuizzesAndTile(page, ELECTORAL_TAB, ELECTORAL_QUIZZES);
    });
  });

  test("Scenario: A visitor types a search and picks a tab at once", async ({
    page,
  }) => {
    await test.step("Given a user opens the home page", async () => {
      await page.setViewportSize(LAPTOP_WINDOW.size);
      await openHomePage(page);
    });

    await test.step(`When they type "${SEARCH}" and choose the social tab right after`, async () => {
      await typeSearch(page, SEARCH);
      await getTab(page, SOCIAL_TAB).click();
    });

    await test.step("Then both the search and the tab stay, in the field and in the address", async () => {
      await expect(page).toHaveURL(`/?q=${SEARCH}&category=social`);
      await expect(getSearchField(page)).toHaveValue(SEARCH);
      await expectQuizzesAndTile(page, SOCIAL_TAB, [SEARCH_RESULT]);
    });
  });

  for (const window of HAPPY_PATH_WINDOWS) {
    test(`Scenario: A visitor narrows the quizzes, keeps them on reload and opens all quizzes the same way (${window.label})`, async ({
      page,
    }) => {
      const main = page.getByRole("main");

      await test.step(`Given a user opens the home page on a ${window.name}`, async () => {
        await page.setViewportSize(window.size);
        await openHomePage(page);
      });

      await narrowQuizList(page, window, HOME_PATH);

      await test.step("And the tile of all quizzes carries the whole choice", async () => {
        await expect(
          main.getByRole("link", { name: ALL_QUIZZES_TILE }),
        ).toHaveAttribute("href", `${LIST_PATH}?${NARROWING.address}`);
      });

      await test.step("When they reload the page", async () => {
        await page.reload();
      });

      await test.step("Then every control still shows the choice and the same quizzes are listed", async () => {
        await expectToolbarShowsNarrowing(page, window);
        await expectQuizzesAndTile(page, NARROWING.tab, NARROWING.quizzes);
      });

      await test.step("When they open all quizzes from the tile", async () => {
        await main.getByRole("link", { name: ALL_QUIZZES_TILE }).click();
      });

      await test.step("Then the list of all quizzes opens with the same search, tab, filters and order", async () => {
        await expect(page).toHaveURL(`${LIST_PATH}?${NARROWING.address}`);
        await expect(
          main.getByRole("heading", { level: 1, name: "Wszystkie quizy" }),
        ).toBeVisible();
        await expectToolbarShowsNarrowing(page, window);
        await expectListedQuizzes(page, NARROWING.tab, NARROWING.quizzes);
      });
    });
  }

  for (const window of HAPPY_PATH_WINDOWS) {
    test(`Scenario: A visitor goes from the home page's editor section to the editor's landing page (${window.label})`, async ({
      page,
    }) => {
      const editor = getEditorSection(page);

      await test.step(`Given a user opens the home page on a ${window.name}`, async () => {
        await page.setViewportSize(window.size);
        await openHomePage(page);
      });

      await test.step("When they scroll to the editor's section", async () => {
        await editor.scrollIntoViewIfNeeded();
      });

      await test.step("Then it shows its line, the examples and the link to the editor's landing page", async () => {
        await expect(editor.getByText(EDITOR_LINE)).toBeVisible();
        await expect(
          editor.getByRole("link", { name: EDITOR_OPEN }),
        ).toBeVisible();
        await expect(editor.getByRole("tab")).toHaveText(
          EDITOR_EXAMPLES.map(({ group }) => group),
        );
        await expect(
          editor.getByTestId("home-editor-example").first(),
        ).toBeVisible();
      });

      await test.step(`When they press "${EDITOR_OPEN}"`, async () => {
        await editor.getByRole("link", { name: EDITOR_OPEN }).click();
      });

      await test.step("Then the editor's landing page opens, with no sign-in asked yet", async () => {
        // Signing in before a new quiz is ../account/create-quiz-sign-in.spec.ts.
        await expect(page).toHaveURL(EDITOR_LANDING_PATH);
        await expect(
          page.getByRole("heading", {
            level: 1,
            name: "Twój quiz na myPolitics",
          }),
        ).toBeVisible();
        await expect(page.getByRole("dialog")).toBeHidden();
      });
    });
  }

  test("Scenario: A visitor watches the editor's examples take turns until they choose one", async ({
    page,
  }) => {
    const editor = getEditorSection(page);
    const [first, second, , last] = EDITOR_EXAMPLES;

    await test.step("Given a user at the editor's section of the home page", async () => {
      await openEditorSection(page);
    });

    await test.step("Then the first example plays and the next one comes by itself", async () => {
      const { groups, steps } = await watchEditorExamples(editor);

      expect(groups.slice(0, 2)).toEqual([first.group, second.group]);
      expect(steps).toEqual(expect.arrayContaining(EDITOR_STEPS));
    });

    await test.step("When they choose the last example", async () => {
      await editor.getByRole("tab", { name: last.group }).click();
    });

    await test.step("Then it stays", async () => {
      const { groups } = await watchEditorExamples(editor);

      expect(groups).toEqual([last.group]);
    });
  });

  test("Scenario: A visitor who prefers reduced motion sees the editor's first example complete", async ({
    page,
  }) => {
    const editor = getEditorSection(page);
    const [first] = EDITOR_EXAMPLES;

    await test.step("Given a user who asked for less movement at the editor's section", async () => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await openEditorSection(page);
    });

    await test.step("Then the first example stands complete and no other one comes", async () => {
      await expect(editor.getByTestId("home-editor-example")).toHaveAttribute(
        "data-step",
        "3",
      );
      expect(await watchEditorExamples(editor)).toEqual({
        groups: [first.group],
        steps: ["3"],
      });
    });
  });

  for (const width of EDITOR_WIDTHS) {
    test(`Scenario: A visitor looks through the editor's examples in a window ${width} px wide`, async ({
      page,
    }) => {
      const editor = getEditorSection(page);

      await test.step("Given a user at the editor's section of the home page", async () => {
        await page.setViewportSize({ width, height: 900 });
        await openEditorSection(page);
      });

      await test.step("Then every example they choose shows its quiz and the report in a section of the same height", async () => {
        const heights = new Set<number>();

        // The first example is on already, so it is chosen last.
        for (const { group, quiz } of [...EDITOR_EXAMPLES].reverse()) {
          await editor.getByRole("tab", { name: group }).click();
          await page.clock.runFor(EDITOR_TURN_MS);
          await expect(editor.getByTestId("home-editor-example")).toHaveCount(
            1,
          );

          const panel = editor.getByRole("tabpanel", { name: group });

          await expect(panel.getByText(quiz)).toBeVisible();
          await expect(panel.getByText(EDITOR_REPORT)).toBeVisible();
          heights.add(await getHeight(editor));
        }
        expect(heights.size).toBe(1);
      });

      await test.step("And the card is inside the section, and the page as wide as the window", async () => {
        const [section, card] = await Promise.all([
          editor.boundingBox(),
          editor.getByTestId("home-editor-card").boundingBox(),
        ]);

        expect(section).not.toBeNull();
        expect(card).not.toBeNull();
        if (section && card) {
          expect(card.x).toBeGreaterThanOrEqual(section.x);
          expect(card.x + card.width).toBeLessThanOrEqual(
            section.x + section.width,
          );
        }
        expect(await isPageAsWideAsWindow(page)).toBe(true);
      });
    });
  }

  for (const window of HAPPY_PATH_WINDOWS) {
    test(`Scenario: A visitor reads what the press wrote about myPolitics (${window.label})`, async ({
      page,
    }) => {
      const press = page.getByRole("region", { name: PRESS_SECTION });
      const cards = press.getByRole("link");
      const shownCount = PRESS_SHOWN_COUNT[window.name];

      await test.step(`Given a user opens the home page on a ${window.name}`, async () => {
        await page.setViewportSize(window.size);
        await openHomePage(page);
      });

      await test.step(`Then ${shownCount} publications show, each a link to the article that opens in a new tab`, async () => {
        await expect(cards.filter({ visible: true })).toHaveCount(shownCount);

        const first = press.getByRole("link", { name: PRESS_FIRST });

        await expect(first).toHaveAttribute("href", PRESS_FIRST_ADDRESS);
        await expect(first).toHaveAttribute("target", "_blank");
      });

      await test.step(`When they press "${PRESS_MORE}"`, async () => {
        await press.getByRole("button", { name: PRESS_MORE }).click();
      });

      await test.step("Then every publication shows and the button collapses them", async () => {
        await expect(cards.filter({ visible: true })).toHaveCount(PRESS_COUNT);
        await expect(
          press.getByRole("button", { name: "Zwiń" }),
        ).toHaveAttribute("aria-expanded", "true");
      });

      await test.step("When they collapse the list", async () => {
        await press.getByRole("button", { name: "Zwiń" }).click();
      });

      await test.step(`Then ${shownCount} publications show again`, async () => {
        await expect(cards.filter({ visible: true })).toHaveCount(shownCount);
      });
    });
  }

  for (const window of HAPPY_PATH_WINDOWS) {
    test(`Scenario: A visitor sees all partners and media (${window.label})`, async ({
      page,
    }) => {
      const wall = page.getByRole("region", { name: WALL_SECTION });
      const getLogos = (name: string) =>
        wall
          .getByRole("list", { name })
          .getByRole("listitem")
          .filter({ visible: true });
      const shownCount = WALL_SHOWN_COUNT[window.name];

      await test.step(`Given a user opens the home page on a ${window.name}`, async () => {
        await page.setViewportSize(window.size);
        await openHomePage(page);
      });

      await test.step("Then the wall shows the first partners and media under their headings, each a link that opens in a new tab", async () => {
        await expect(getLogos(WALL_PARTNERS)).toHaveCount(shownCount.partners);
        await expect(getLogos(WALL_MEDIA)).toHaveCount(shownCount.media);
        await expect(
          wall.getByRole("link", { name: WALL_PARTNER }),
        ).toHaveAttribute("target", "_blank");
      });

      await test.step(`When they press "${WALL_MORE}", the one button of the wall`, async () => {
        await expect(wall.getByRole("button")).toHaveCount(1);
        await wall.getByRole("button", { name: WALL_MORE }).click();
      });

      await test.step("Then both groups show every logo and the button reads Zwiń", async () => {
        await expect(getLogos(WALL_PARTNERS)).toHaveCount(
          WALL_ALL_COUNT.partners,
        );
        await expect(getLogos(WALL_MEDIA)).toHaveCount(WALL_ALL_COUNT.media);
        await expect(
          wall.getByRole("button", { name: "Zwiń" }),
        ).toHaveAttribute("aria-expanded", "true");
      });
    });
  }

  for (const window of HAPPY_PATH_WINDOWS) {
    test(`Scenario: A visitor writes to us (${window.label})`, async ({
      page,
    }) => {
      const contact = page.getByRole("region", { name: CONTACT_QUESTION });

      await test.step(`Given a user opens the home page on a ${window.name}`, async () => {
        await page.setViewportSize(window.size);
        await openHomePage(page);
      });

      await test.step("When they scroll to the end of the page", async () => {
        await contact.scrollIntoViewIfNeeded();
      });

      await test.step("Then the contact block is there, the page as wide as the window", async () => {
        await expect(contact).toBeInViewport();
        expect(await isPageAsWideAsWindow(page)).toBe(true);
      });

      await test.step(`And "Napisz do nas" opens the foundation's contact section in a new tab`, async () => {
        const link = contact.getByRole("link", { name: CONTACT_LINK });

        await expect(link).toBeVisible();
        await expect(link).toHaveAttribute("href", CONTACT_ADDRESS);
        await expect(link).toHaveAttribute("target", "_blank");
      });
    });
  }

  for (const window of HAPPY_PATH_WINDOWS) {
    test(`Scenario: A visitor reaches the end of the page (${window.label})`, async ({
      page,
    }) => {
      const band = page.locator("section").filter({ hasText: CLOSING_LINE });

      await test.step(`Given a user opens the home page on a ${window.name}`, async () => {
        await page.setViewportSize(window.size);
        await openHomePage(page);
      });

      await test.step("When they scroll to the end of the page", async () => {
        await band.scrollIntoViewIfNeeded();
      });

      await test.step("Then the closing band is there, with its line and no action", async () => {
        await expect(band.getByText(CLOSING_LINE)).toBeInViewport();
        await expect(band.getByRole("link")).toHaveCount(0);
      });

      await test.step("And it is as wide as the footer and touches it", async () => {
        await expect
          .poll(async () => {
            const [box, footer] = await Promise.all([
              band.boundingBox(),
              page.getByRole("contentinfo").boundingBox(),
            ]);

            return (
              !!box &&
              !!footer &&
              box.x === footer.x &&
              box.width === footer.width &&
              Math.abs(box.y + box.height - footer.y) < 1
            );
          })
          .toBe(true);
        expect(await isPageAsWideAsWindow(page)).toBe(true);
      });
    });
  }
});
