import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";

startWithDecidedConsent();

const HOME_PATH = "/";
const PROMOTION_NAME = "Dołącz na Discord Fundacji Generacja Innowacja";
const HERO_QUIZ = "Quiz Tożsamościowy";
const HERO_START = "Rozpocznij quiz";
const HERO_START_ADDRESS = "/surveys/mypolitics";
const HERO_FACTS = ["102 pytania", "ok. 15 min"];
const SAMPLE_RESULT = "Przykładowy wynik";
const FEATURES = [
  "+4 000 000 osób",
  "Nikt nas nie finansuje",
  "Algorytm jest jawny",
];
const ALGORITHM_LINK = "Sprawdź jak działa algorytm.";
const WHITE_PAPER_ADDRESS = "https://mypolitics.pl/static/whitepaper.pdf";
// The wall of partners and media: six partners and eighteen media at first,
// all thirty-three after "Pokaż wszystkie"; the contact block under it.
const WALL_SECTION = "Partnerzy i media";
const WALL_PARTNERS = "Współpracowaliśmy z";
const WALL_MEDIA = "Pisali i mówili o nas";
const WALL_MORE = "Pokaż wszystkie (33)";
const WALL_PARTNER_COUNT = 6;
const WALL_MEDIA_COUNT = 18;
const WALL_PARTNER_ALL_COUNT = 9;
const WALL_MEDIA_ALL_COUNT = 24;
const CONTACT_QUESTION = "Masz pytanie albo pomysł na współpracę?";
const CONTACT_LINK = "Napisz do nas (otwiera się w nowej karcie)";
const CONTACT_ADDRESS = "https://gi.org.pl/#kontakt";
// "Piszą o nas": six publications on a laptop, three on a phone, and all
// fourteen under "Wszystkie publikacje".
const PRESS_SECTION = "Piszą o nas";
const PRESS_MORE = "Wszystkie publikacje";
const PRESS_FIRST = "Latarnik wyborczy myPolitics";
const PRESS_FIRST_ADDRESS =
  "https://tvrepublika.pl/Polska/Test-preferencji-przed-II-tura-Wyborow-Prezydenckich-2025/189507";
const PRESS_HIGHLIGHTED_COUNT = 6;
const PRESS_PHONE_COUNT = 3;
const PRESS_COUNT = 14;
const TAB_LIST_NAME = "Rodzaje quizów";
const ALL_TAB = "Wszystkie";
const ELECTORAL_TAB = "Wyborcze";
const SOCIAL_TAB = "Społecznościowe";
// The two quizzes featured under the hero. The grid shows the five most
// popular of the other quizzes; a tab or a search looks through every quiz.
const FEATURED_SECTION = "Wyróżnione";
const FEATURED_QUIZZES = ["Quiz Prezydencki 2025", "Polskie Lata 90."];
const FEATURED_QUIZ_ADDRESS = "/quizzes/prezydencki2025";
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
const ALL_QUIZZES_TILE = /^Wszystkie quizy/;
const SEARCH = "lata";
const SEARCH_RESULT = "Polskie Lata 90.";
const FILTERS = "Filtry";
const IDENTITY_FILTER = /^Tożsamość/;
// "Filtry" with one chosen option; screen readers hear the count.
const FILTERS_WITH_ONE = /^Filtry.*wybrane: 1$/;
const IDENTITY_QUIZZES = ["Quiz Tożsamościowy"];
const WIDE_WINDOW = { width: 1280, height: 900 };
const NARROW_WINDOW = { width: 360, height: 740 };
const TABLET_WINDOW = { width: 768, height: 1024 };
// Twice the regular gap between two tabs: more than that is a hole in the row.
const WIDEST_TAB_GAP = 16;
const EDITOR_SECTION = "Zrób własny quiz";
const EDITOR_OPEN = "Otwórz edytor";
const EDITOR_LINE =
  "Twoje pytania, Twoje wyniki - dla klasy, organizacji albo znajomych. Bez kodu.";
// The widths the editor's section is checked at: the narrowest phone, a
// common phone and a laptop.
const EDITOR_WIDTHS = [320, 360, 1440];

// Opens the home page and waits for the pictures it displays as well: one
// that arrives late moves everything below it, and a click made at that moment
// misses. A picture that is not displayed at this width is never downloaded,
// and a lazy one far below the window is not downloaded yet: the pictures of
// the quiz cards are fixed in size, so they move nothing.
const openHomePage = async (page: Page) => {
  await openPage(page, HOME_PATH);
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

const getTab = (page: Page, name: string) =>
  page.getByRole("tablist", { name: TAB_LIST_NAME }).getByRole("tab", { name });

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

// A quiz card is one link, named by its quiz.
const getQuizCard = (page: Page, name: string) =>
  page.getByRole("link", { name, exact: true });

// How far the centre of the first and of the last orientation of a featured
// card's picture stands from the picture's left and right edges, in pixels:
// 0 when the picture cuts each of them at half.
const getOuterOrientationOffsets = (page: Page, name: string) =>
  getQuizCard(page, name).evaluate((card) => {
    const picture = card.querySelector("[aria-hidden='true']");
    const box = picture?.getBoundingClientRect();
    const centres = Array.from(
      picture?.querySelectorAll("[data-testid='orientation-avatar']") ?? [],
      (avatar) => {
        const { left, width } = avatar.getBoundingClientRect();

        return left + width / 2;
      },
    );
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

// The quizzes of a tab's panel in their order, and the tile of all quizzes
// after them.
const expectListedQuizzes = async (
  page: Page,
  tabName: string,
  quizzes: string[],
) => {
  const panel = page.getByRole("tabpanel", { name: tabName });
  const cards = panel.locator('a[href^="/quizzes/"]');

  await expect(cards).toHaveCount(quizzes.length);
  for (const [index, name] of quizzes.entries()) {
    await expect(cards.nth(index)).toHaveAccessibleName(name);
  }
  await expect(
    panel.getByRole("link", { name: ALL_QUIZZES_TILE }),
  ).toBeVisible();
};

test.describe("Feature: Home page", () => {
  test("Scenario: A visitor sees what the platform offers", async ({
    page,
  }) => {
    const main = page.getByRole("main");

    await test.step("Given a user opens the home page in a wide window", async () => {
      // The featured rows stand still, so their places can be measured.
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize(WIDE_WINDOW);
      await openHomePage(page);
    });

    await test.step("Then the page opens with the hero of the identity quiz, its logo the one heading of level 1", async () => {
      await expect(main.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(
        main.getByRole("heading", { level: 1, name: HERO_QUIZ }),
      ).toBeVisible();
    });

    await test.step("And the hero shows the quiz's facts, an example result and the start of the quiz", async () => {
      // The hero comes first; a card of the list may share a fact with it.
      for (const fact of HERO_FACTS) {
        await expect(
          main.getByText(fact, { exact: true }).first(),
        ).toBeAttached();
      }
      await expect(
        main.getByRole("figure", { name: SAMPLE_RESULT }),
      ).toBeVisible();
      await expect(
        main.getByRole("link", { name: HERO_START }),
      ).toHaveAttribute("href", HERO_START_ADDRESS);
    });

    await test.step("And there is no promotion banner and no card of the identity quiz", async () => {
      await expect(
        main.getByRole("link", { name: PROMOTION_NAME }),
      ).toHaveCount(0);
      await expect(getQuizCard(page, HERO_QUIZ)).toHaveCount(0);
    });

    await test.step("And two featured quizzes under it, each a link to its page, their outer orientations cut at half", async () => {
      const featured = main.getByRole("region", { name: FEATURED_SECTION });

      await expect(featured.getByRole("link")).toHaveCount(
        FEATURED_QUIZZES.length,
      );
      await expect(getQuizCard(page, FEATURED_QUIZZES[0])).toHaveAttribute(
        "href",
        FEATURED_QUIZ_ADDRESS,
      );
      await expectOuterOrientationsCutAtHalf(page);
    });

    await test.step("And the three features of the platform, with the way to the algorithm", async () => {
      for (const feature of FEATURES) {
        await expect(
          main.getByRole("heading", { level: 3, name: feature }),
        ).toBeVisible();
      }
      await expect(
        main.getByRole("link", { name: ALGORITHM_LINK }),
      ).toHaveAttribute("href", WHITE_PAPER_ADDRESS);
    });

    await test.step("And the five most popular other quizzes under the tab of all quizzes, each card a link to its page, then the tile of all quizzes", async () => {
      await expect(getTab(page, ALL_TAB)).toHaveAttribute(
        "aria-selected",
        "true",
      );
      await expectListedQuizzes(page, ALL_TAB, ALL_QUIZZES);
      await expect(getQuizCard(page, LOGO_QUIZ)).toHaveAttribute(
        "href",
        LOGO_QUIZ_ADDRESS,
      );
      await expect(
        main.getByRole("link", { name: ALL_QUIZZES_TILE }),
      ).toHaveAttribute("href", "/quizzes");
    });

    await test.step("And the controls of the toolbar are 40 px high", async () => {
      // The search field is the pill around the input.
      for (const control of [
        main.getByRole("search").locator(":scope > div").first(),
        getTab(page, ALL_TAB),
        main.getByRole("button", { name: FILTERS }),
        main.getByRole("button", { name: /^Sortuj:/ }),
      ]) {
        expect(
          (await control.boundingBox())?.height,
          await control.evaluate((element) => element.outerHTML.slice(0, 80)),
        ).toBeCloseTo(40, 0);
      }
    });

    await test.step("And no action for more quizzes or for an own quiz under the list", async () => {
      await expect(
        main.getByRole("button", { name: "Zobacz więcej" }),
      ).toHaveCount(0);
      await expect(
        main.getByRole("button", { name: "Stwórz własny" }),
      ).toHaveCount(0);
    });

    await test.step("And the editor's section: one line, the button to the editor and the editor's drag and drop, standing at the drop under reduced motion", async () => {
      const editor = main.getByRole("region", { name: EDITOR_SECTION });

      await editor.scrollIntoViewIfNeeded();
      await expect(editor.getByText(EDITOR_LINE)).toBeVisible();
      await expect(
        editor.getByRole("button", { name: EDITOR_OPEN }),
      ).toBeVisible();
      await expect(
        editor.getByTestId("home-editor-illustration"),
      ).toHaveAttribute("data-frame", "dropped");
    });
  });

  test("Scenario: A visitor filters the quizzes by kind", async ({ page }) => {
    await test.step("Given a user opens the home page", async () => {
      await page.setViewportSize(WIDE_WINDOW);
      await openHomePage(page);
      await expectListedQuizzes(page, ALL_TAB, ALL_QUIZZES);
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
      await expectListedQuizzes(page, ELECTORAL_TAB, ELECTORAL_QUIZZES);
    });

    await test.step("When they choose the social tab", async () => {
      await getTab(page, SOCIAL_TAB).click();
    });

    await test.step("Then only the social quizzes are listed", async () => {
      await expectListedQuizzes(page, SOCIAL_TAB, SOCIAL_QUIZZES);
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
      await expectListedQuizzes(page, ALL_TAB, ALL_QUIZZES);
    });

    await test.step("When they press the right arrow", async () => {
      await page.keyboard.press("ArrowRight");
    });

    await test.step("Then the electoral tab is selected and its quizzes are listed", async () => {
      await expect(getTab(page, ELECTORAL_TAB)).toBeFocused();
      await expectListedQuizzes(page, ELECTORAL_TAB, ELECTORAL_QUIZZES);
    });
  });

  test("Scenario: A visitor searches and filters the quizzes, then opens all quizzes with the same filters", async ({
    page,
  }) => {
    const main = page.getByRole("main");

    await test.step("Given a user opens the home page", async () => {
      await page.setViewportSize(WIDE_WINDOW);
      await openHomePage(page);
    });

    await test.step(`When they search for "${SEARCH}"`, async () => {
      // Key by key, as a person types: the field must not lose a letter
      // while the address follows.
      await main
        .getByRole("searchbox", { name: "Szukaj" })
        .pressSequentially(SEARCH);
    });

    await test.step("Then only the matching quiz is listed, the address holds the search and the tile carries it", async () => {
      await expectListedQuizzes(page, ALL_TAB, [SEARCH_RESULT]);
      await expect(page).toHaveURL(`/?q=${SEARCH}`);
      await expect(
        main.getByRole("link", { name: ALL_QUIZZES_TILE }),
      ).toHaveAttribute("href", `/quizzes?q=${SEARCH}`);
    });

    await test.step("When they clear the search and choose a result kind in the filters", async () => {
      await main.getByRole("searchbox", { name: "Szukaj" }).fill("");
      await main.getByRole("button", { name: FILTERS }).click();
      await main
        .getByRole("group", { name: FILTERS })
        .getByRole("button", { name: IDENTITY_FILTER })
        .click();
      await main.getByRole("button", { name: /^Pokaż \d/ }).click();
    });

    await test.step("Then the filters close, Filtry counts the choice and the address holds it", async () => {
      await expect(
        main.getByRole("button", { name: FILTERS_WITH_ONE }),
      ).toBeFocused();
      await expect(page).toHaveURL("/?wynik=identity");
      await expectListedQuizzes(page, ALL_TAB, IDENTITY_QUIZZES);
    });

    await test.step("When they reload the page", async () => {
      await page.reload();
    });

    await test.step("Then the choice is still there", async () => {
      await expect(
        main.getByRole("button", { name: FILTERS_WITH_ONE }),
      ).toBeVisible();
      await expectListedQuizzes(page, ALL_TAB, IDENTITY_QUIZZES);
    });

    await test.step("When they open all quizzes from the tile", async () => {
      await main.getByRole("link", { name: ALL_QUIZZES_TILE }).click();
    });

    await test.step("Then the address of all quizzes carries the filter", async () => {
      await expect(page).toHaveURL("/quizzes?wynik=identity");
    });
  });

  test("Scenario: A visitor types a search and picks a tab at once", async ({
    page,
  }) => {
    const main = page.getByRole("main");

    await test.step("Given a user opens the home page", async () => {
      await page.setViewportSize(WIDE_WINDOW);
      await openHomePage(page);
    });

    await test.step(`When they type "${SEARCH}" and choose the social tab right after`, async () => {
      await main
        .getByRole("searchbox", { name: "Szukaj" })
        .pressSequentially(SEARCH);
      await getTab(page, SOCIAL_TAB).click();
    });

    await test.step("Then both the search and the tab stay, in the field and in the address", async () => {
      await expect(page).toHaveURL(`/?q=${SEARCH}&kategoria=social`);
      await expect(main.getByRole("searchbox", { name: "Szukaj" })).toHaveValue(
        SEARCH,
      );
      await expectListedQuizzes(page, SOCIAL_TAB, [SEARCH_RESULT]);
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

  test("Scenario: A visitor sees the quizzes in a narrow window", async ({
    page,
  }) => {
    await test.step("Given a user opens the home page in a narrow window", async () => {
      // The featured rows stand still, so their places can be measured.
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize(NARROW_WINDOW);
      await openHomePage(page);
    });

    await test.step("Then the page is as wide as the window", async () => {
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth,
        ),
      ).toBe(true);
    });

    await test.step("And the logo of the hero and its start are on the first screen", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: HERO_QUIZ }),
      ).toBeInViewport();
      await expect(
        page.getByRole("link", { name: HERO_START }),
      ).toBeInViewport();
    });

    await test.step("And the quiz tabs that share a row stand next to each other", async () => {
      const gaps = await getGapsBetweenTabsInARow(page);

      expect(gaps.length).toBeGreaterThan(0);
      expect(Math.max(...gaps)).toBeLessThan(WIDEST_TAB_GAP);
    });

    await test.step("And the featured quizzes, their outer orientations cut at half", async () => {
      await expectOuterOrientationsCutAtHalf(page);
    });

    await test.step("And the five quizzes are rows of a list, each name whole on its row", async () => {
      await expectListedQuizzes(page, ALL_TAB, ALL_QUIZZES);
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

  test("Scenario: A visitor sees the editor's section at every width", async ({
    page,
  }) => {
    for (const width of EDITOR_WIDTHS) {
      await test.step(`Given the home page in a window ${width} px wide`, async () => {
        await page.setViewportSize({ width, height: 900 });
        await openHomePage(page);
      });

      const editor = page
        .getByRole("main")
        .getByRole("region", { name: EDITOR_SECTION });

      await test.step("When they scroll to the editor's section", async () => {
        await editor.scrollIntoViewIfNeeded();
      });

      await test.step("Then the drag and drop plays in its card, inside the section, and the page is as wide as the window", async () => {
        const illustration = editor.getByTestId("home-editor-illustration");

        await expect(illustration).toBeVisible();
        await expect(illustration).not.toHaveAttribute("data-frame", "rest", {
          timeout: 5000,
        });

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
        expect(
          await page.evaluate(
            () =>
              document.documentElement.scrollWidth <=
              document.documentElement.clientWidth,
          ),
        ).toBe(true);
      });
    }
  });

  test("Scenario: A visitor looks through the partners and media and finds the contact", async ({
    page,
  }) => {
    const wall = page.getByRole("region", { name: WALL_SECTION });
    const getLogos = (name: string) =>
      wall
        .getByRole("list", { name })
        .getByRole("listitem")
        .filter({ visible: true });

    await test.step("Given a user opens the home page in a wide window", async () => {
      await page.setViewportSize(WIDE_WINDOW);
      await openHomePage(page);
    });

    await test.step("Then the wall shows the first partners and media under their headings", async () => {
      await expect(getLogos(WALL_PARTNERS)).toHaveCount(WALL_PARTNER_COUNT);
      await expect(getLogos(WALL_MEDIA)).toHaveCount(WALL_MEDIA_COUNT);
      await expect(
        wall.getByRole("link", {
          name: "Stowarzyszenie Demagog (otwiera się w nowej karcie)",
        }),
      ).toHaveAttribute("target", "_blank");
    });

    await test.step("When they press the one button of the wall", async () => {
      await expect(wall.getByRole("button")).toHaveCount(1);
      await wall.getByRole("button", { name: WALL_MORE }).click();
    });

    await test.step("Then both groups show every logo and the button reads Zwiń", async () => {
      await expect(getLogos(WALL_PARTNERS)).toHaveCount(WALL_PARTNER_ALL_COUNT);
      await expect(getLogos(WALL_MEDIA)).toHaveCount(WALL_MEDIA_ALL_COUNT);
      await expect(wall.getByRole("button", { name: "Zwiń" })).toHaveAttribute(
        "aria-expanded",
        "true",
      );
    });

    await test.step("And the page ends with the contact block, which opens the foundation's contact section in a new tab", async () => {
      const contact = page.getByRole("region", { name: CONTACT_QUESTION });
      const link = contact.getByRole("link", { name: CONTACT_LINK });

      await expect(link).toHaveAttribute("href", CONTACT_ADDRESS);
      await expect(link).toHaveAttribute("target", "_blank");
    });
  });

  test("Scenario: A visitor reads what the press wrote about myPolitics", async ({
    page,
  }) => {
    const press = page.getByRole("region", { name: PRESS_SECTION });
    const cards = press.getByRole("link");

    await test.step("Given a user opens the home page in a wide window", async () => {
      await page.setViewportSize(WIDE_WINDOW);
      await openHomePage(page);
    });

    await test.step("Then six publications show, each a link that opens in a new tab", async () => {
      await expect(cards.filter({ visible: true })).toHaveCount(
        PRESS_HIGHLIGHTED_COUNT,
      );
      const first = press.getByRole("link", { name: PRESS_FIRST });

      await expect(first).toHaveAttribute("href", PRESS_FIRST_ADDRESS);
      await expect(first).toHaveAttribute("target", "_blank");
    });

    await test.step("When they open all publications", async () => {
      await press.getByRole("button", { name: PRESS_MORE }).click();
    });

    await test.step("Then every publication shows and the button collapses them", async () => {
      await expect(cards.filter({ visible: true })).toHaveCount(PRESS_COUNT);
      await expect(press.getByRole("button", { name: "Zwiń" })).toHaveAttribute(
        "aria-expanded",
        "true",
      );
    });

    await test.step("When the window is as narrow as a phone and they collapse the list", async () => {
      await page.setViewportSize(NARROW_WINDOW);
      await press.getByRole("button", { name: "Zwiń" }).click();
    });

    await test.step("Then three publications show", async () => {
      await expect(cards.filter({ visible: true })).toHaveCount(
        PRESS_PHONE_COUNT,
      );
    });
  });
});
