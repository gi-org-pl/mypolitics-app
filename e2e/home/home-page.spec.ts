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
const TAB_LIST_NAME = "Rodzaje quizów";
const ALL_TAB = "Wszystkie";
const ELECTORAL_TAB = "Wyborcze";
const SOCIAL_TAB = "Społecznościowe";
// The two quizzes featured under the hero, and the quizzes of the catalogue
// without them and the one of the hero.
const FEATURED_SECTION = "Wyróżnione";
const FEATURED_QUIZZES = ["Quiz Prezydencki 2025", "Polskie Lata 90."];
const FEATURED_QUIZ_ADDRESS = "/quizzes/prezydencki2025";
const ELECTORAL_QUIZZES = [
  "Wyborczy 2023",
  "Eurowyborczy 2024",
  "Warszawski Radar Wyborczy",
];
const SOCIAL_QUIZZES = [
  "600+ pytań",
  "Test preferencji muzycznych",
  "Filozoficzny",
  "Kraje starożytne",
  "2137values",
  "Polityka USA",
  "Test męskości",
];
const ALL_QUIZZES = [...ELECTORAL_QUIZZES, ...SOCIAL_QUIZZES];
const LOGO_QUIZ_ADDRESS = "/quizzes/wyborczy-2023";
const WIDE_WINDOW = { width: 1280, height: 900 };
const NARROW_WINDOW = { width: 360, height: 740 };
// Twice the regular gap between two tabs: more than that is a hole in the row.
const WIDEST_TAB_GAP = 16;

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

const expectListedQuizzes = async (
  page: Page,
  tabName: string,
  quizzes: string[],
) => {
  const panel = page.getByRole("tabpanel", { name: tabName });

  await expect(panel.getByRole("link")).toHaveCount(quizzes.length);

  for (const name of quizzes) {
    await expect(panel.getByRole("link", { name, exact: true })).toBeVisible();
  }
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

    await test.step("And every quiz under the tab of all quizzes, each card a link to its page", async () => {
      await expect(getTab(page, ALL_TAB)).toHaveAttribute(
        "aria-selected",
        "true",
      );
      await expectListedQuizzes(page, ALL_TAB, ALL_QUIZZES);
      await expect(getQuizCard(page, ELECTORAL_QUIZZES[0])).toHaveAttribute(
        "href",
        LOGO_QUIZ_ADDRESS,
      );
    });

    await test.step("And the actions for more quizzes and for an own quiz", async () => {
      await expect(
        main.getByRole("button", { name: "Zobacz więcej" }),
      ).toBeVisible();
      await expect(
        main.getByRole("button", { name: "Stwórz własny" }),
      ).toBeVisible();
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

    await test.step("And every quiz is listed, its whole name on its card", async () => {
      await expectListedQuizzes(page, ALL_TAB, ALL_QUIZZES);
    });

    await test.step("When they open a quiz of the list", async () => {
      await getQuizCard(page, ELECTORAL_QUIZZES[0]).click();
    });

    await test.step("Then they are on the page of that quiz", async () => {
      await expect(page).toHaveURL(LOGO_QUIZ_ADDRESS);
    });
  });

  test("Scenario: A visitor looks through the partners and media and finds the contact", async ({
    page,
  }) => {
    const wall = page.getByRole("region", { name: WALL_SECTION });
    const getLogos = (name: string) =>
      wall
        .getByRole("list", { name })
        .getByRole("img")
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
});
