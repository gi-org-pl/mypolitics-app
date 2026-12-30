import { expect, type Page, test } from "@playwright/test";

import { blockApi } from "../api/blockApi";
import { readQuizDetails, readQuizList } from "../api/quizReplies.mjs";
import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";

startWithDecidedConsent();

// The home page of a visitor who comes to it with no quiz known: the list the
// site was built with did not load and the API has not answered yet. What
// holds the places above the list of quizzes has to be as tall as what
// replaces it, or the page jumps.

const START_PATH = "/terms";
const HOME_LINK_NAME = "Strona główna";
const SNAPSHOT_ADDRESS = "**/quiz-catalogue.json";
const LIST_ADDRESS = /\/v1\/survey\?/;
const DETAILS_ADDRESS = /\/v1\/survey\/[^/?]+(?:\?|$)/;
const CORS_HEADERS = { "access-control-allow-origin": "*" };
const FEATURED_SECTION = "Wyróżnione";
const LIST_SECTION = "Quizy";
const HERO_PLACE = "home-hero-intro-skeleton";
const HERO_QUIZ = "myPolitics Quiz Tożsamościowy";
const PRESIDENTIAL_ID = "270f6c12-6551-4661-bfcf-52635a703928";
const PRESIDENTIAL_LOGO = "https://cdn.example.com/prezydencki2025.svg";
const LOGO_FILE =
  '<svg xmlns="http://www.w3.org/2000/svg" width="355" height="97"/>';
const FEATURED_QUIZ = "Test polityczny lat 90.";
const WINDOWS = [
  { width: 320, height: 740 },
  { width: 360, height: 740 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
];
// One line of a card's text: how many lines a name or a description takes is
// known only with the quiz.
const LINE_PX = 24;
// How long the home page may take to open after the press.
const OPENING_MS = 3000;

// The quizzes as the home page has them: one tagged for the hero and two
// featured, with the names, the descriptions and the facts they have in the
// API.
const PUBLISHED: Record<
  string,
  { title: string; description: string; solved: number }
> = {
  "qt-2025": {
    title: HERO_QUIZ,
    description:
      "Najbardziej zaawansowany test poglądów politycznych. Poznaj najbliższą ideologię, partię i porównaj ze znajomymi!",
    solved: 405_261,
  },
  prezydencki2025: {
    title: "Barometr Prezydencki 2025",
    description:
      "Głosuj świadomie. Poznaj najbliższego sobie kandydata na prezydenta w 2025!",
    solved: 543_753,
  },
  "test-polityczny-lat-90": {
    title: FEATURED_QUIZ,
    description:
      "To test polityczny lat 90, z tamtejszymi partiami i problemami.",
    solved: 25_002,
  },
};
const quizzes = readQuizList("https://api.test/v1/survey?tags=listing").map(
  (quiz) => {
    const published = PUBLISHED[quiz.slugs[0]];

    if (!published) return quiz;

    const { solved, ...texts } = published;

    return {
      ...quiz,
      ...texts,
      project: { ...quiz.project, totalSolvedSurveys: solved },
    };
  },
);

// The API answers with the quizzes when the scenario lets it.
const holdQuizList = async (page: Page) => {
  let answer = () => {};
  const isLetGo = new Promise<void>((resolve) => {
    answer = resolve;
  });

  await blockApi(page);
  await page.route(SNAPSHOT_ADDRESS, (route) => route.abort());
  await page.route(LIST_ADDRESS, async (route) => {
    await isLetGo;
    await route.fulfill({ json: quizzes, headers: CORS_HEADERS });
  });
  await page.route(PRESIDENTIAL_LOGO, (route) =>
    route.fulfill({ contentType: "image/svg+xml", body: LOGO_FILE }),
  );
  // Only the quiz itself says how long it takes, one of the facts on its card,
  // and which logo stands there for its name.
  await page.route(DETAILS_ADDRESS, (route) => {
    const id = new URL(route.request().url()).pathname.split("/").at(-1) ?? "";

    return route.fulfill({
      json: {
        ...readQuizDetails(id),
        ...(id === PRESIDENTIAL_ID ? { logoUrl: PRESIDENTIAL_LOGO } : {}),
      },
      headers: CORS_HEADERS,
    });
  });

  return answer;
};

// How far down the page the heading of a section stands.
const getHeadingTop = (page: Page, name: string) =>
  page
    .getByRole("heading", { level: 2, name, exact: true })
    .evaluate((heading) => heading.getBoundingClientRect().top + scrollY);

test.describe("Feature: What holds the places of the quizzes on the home page", () => {
  for (const window of WINDOWS) {
    test(`Scenario: The hero and the featured quizzes take the places held for them (${window.width} px)`, async ({
      page,
    }) => {
      const answer = await holdQuizList(page);
      const featured = page.getByRole("region", { name: FEATURED_SECTION });
      let featuredTop = 0;
      let listTop = 0;

      await test.step("Given a visitor comes to the home page with no quiz known yet", async () => {
        await page.setViewportSize(window);
        // A press before the app has come to life opens the prerendered home
        // page, which has its quizzes, so it is made again.
        await expect(async () => {
          await openPage(page, START_PATH);
          await page
            .getByRole("banner")
            .getByRole("link", { name: HOME_LINK_NAME })
            .click();
          await expect(featured).toHaveAttribute("aria-busy", "true", {
            timeout: OPENING_MS,
          });
          await expect(page.getByTestId(HERO_PLACE)).toBeVisible();
        }).toPass();
        featuredTop = await getHeadingTop(page, FEATURED_SECTION);
        listTop = await getHeadingTop(page, LIST_SECTION);
      });

      await test.step("When the quizzes arrive", async () => {
        answer();
        await expect(
          page.getByRole("heading", { level: 1, name: HERO_QUIZ }),
        ).toBeVisible();
        await expect(
          featured.getByRole("link", { name: FEATURED_QUIZ }),
        ).toBeVisible();
      });

      await test.step("Then the sections stand where their places were held", async () => {
        expect(await getHeadingTop(page, FEATURED_SECTION)).toBe(featuredTop);
        expect(
          Math.abs((await getHeadingTop(page, LIST_SECTION)) - listTop),
        ).toBeLessThan(LINE_PX);
      });
    });
  }
});
