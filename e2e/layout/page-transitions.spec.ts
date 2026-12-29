import { expect, type JSHandle, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { mockSurveyApi } from "../survey/mockSurveyApi";
import { QUIZ_NAME } from "../survey/survey.fixture";
import { featuredSurveyFixture } from "../survey/survey-featured.fixture";
import { openPage } from "./openPage";

startWithDecidedConsent();

const FEATURED_SECTION = "Wyróżnione";
const FEATURED_ADDRESS = "/quizzes/prezydencki2025";
const SURVEY_ADDRESS = "/surveys/prezydencki2025";
const CATEGORIES_PROMPT = "Wybierz 1 najważniejszy dla Ciebie temat.";
const STOP = "Zatrzymaj ruch";
const WINDOWS = [
  { label: "a wide window", size: { width: 1280, height: 900 } },
  { label: "a phone", size: { width: 360, height: 740 } },
];
// What the browser or React says when a transition goes wrong: a name met
// twice, a transition cut short and not caught, hydration that does not meet
// the prerendered HTML.
const TRANSITION_ERROR =
  /view.?transition|transition was skipped|duplicate|hydrat|Minified React error/i;

type CountedWindow = Window & { pageTransitions?: number };

// Counts the view transitions the page starts. A browser without them starts
// none, and the app swaps the views at once there.
const countTransitions = async (page: Page) => {
  await page.addInitScript(() => {
    const counted = window as CountedWindow;
    const start = Document.prototype.startViewTransition;

    counted.pageTransitions = 0;
    if (typeof start !== "function") return;
    Document.prototype.startViewTransition = function (
      this: Document,
      ...args: Parameters<Document["startViewTransition"]>
    ) {
      counted.pageTransitions = (counted.pageTransitions ?? 0) + 1;

      return start.apply(this, args);
    };
  });
};

const getTransitionCount = (page: Page) =>
  page.evaluate(() => (window as CountedWindow).pageTransitions);

const hasViewTransitions = (page: Page) =>
  page.evaluate(() => typeof document.startViewTransition === "function");

const collectErrors = (page: Page) => {
  const errors: string[] = [];

  page.on("console", (message) => {
    if (TRANSITION_ERROR.test(message.text())) errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(String(error)));

  return errors;
};

// How the view on screen came, as the app tells the stylesheet.
const getTransitionMark = (page: Page) =>
  page.locator("html").getAttribute("data-page-transition");

const getLandingHeading = (page: Page) =>
  page.getByRole("main").getByRole("heading", { level: 1, name: QUIZ_NAME });

const getCategories = (page: Page) =>
  page.getByRole("group", { name: CATEGORIES_PROMPT });

// The way to the quiz is its card among the featured ones: a picture beside
// the text, above it on a phone.
const openFeaturedQuiz = (page: Page) =>
  page
    .getByRole("main")
    .getByRole("region", { name: FEATURED_SECTION })
    .locator(`a[href='${FEATURED_ADDRESS}']`)
    .click();

const getStart = (page: Page) =>
  page.getByRole("link", { name: "Rozwiąż quiz" }).first();

const startQuiz = (page: Page) => getStart(page).click();

test.describe("Feature: Moving between the views of the path of a taker", () => {
  test.beforeEach(async ({ page }) => {
    await mockSurveyApi(page, featuredSurveyFixture);
    await countTransitions(page);
  });

  for (const window of WINDOWS) {
    test(`Scenario: A visitor goes from the home page to a questionnaire and back (${window.label})`, async ({
      page,
    }) => {
      const errors = collectErrors(page);
      let header: JSHandle<HTMLElement | null> | undefined;
      let supportsTransitions = false;
      let expected = 0;

      // One more view transition ran, where the browser has them.
      const expectOneMoreTransition = async () => {
        expected += 1;
        expect(await getTransitionCount(page)).toBe(
          supportsTransitions ? expected : 0,
        );
      };

      await test.step(`Given a user opens the home page on ${window.label}`, async () => {
        await page.setViewportSize(window.size);
        await openPage(page, "/");
        header = await page.evaluateHandle(() =>
          document.querySelector("header"),
        );
        supportsTransitions = await hasViewTransitions(page);
      });

      await test.step("When they open a featured quiz", async () => {
        await openFeaturedQuiz(page);
      });

      await test.step("Then the landing page of the quiz comes forward, with a view transition where the browser has them", async () => {
        await expect(page).toHaveURL(FEATURED_ADDRESS);
        await expect(getLandingHeading(page)).toBeVisible();
        expect(await getTransitionMark(page)).toBe("forward");
        await expectOneMoreTransition();
      });

      await test.step('When they press "Rozwiąż quiz"', async () => {
        await startQuiz(page);
      });

      await test.step("Then the questionnaire comes forward under the same header", async () => {
        await expect(page).toHaveURL(SURVEY_ADDRESS);
        await expect(getCategories(page)).toBeVisible();
        expect(await getTransitionMark(page)).toBe("forward");
        expect(
          await page.evaluate(
            (before) => before === document.querySelector("header"),
            header,
          ),
        ).toBe(true);
        await expectOneMoreTransition();
      });

      await test.step("When they go back", async () => {
        await page.goBack();
      });

      await test.step("Then the landing page comes back", async () => {
        await expect(page).toHaveURL(FEATURED_ADDRESS);
        // The questionnaire has the same heading, and may be on screen still.
        await expect(getStart(page)).toBeVisible();
        await expect(getLandingHeading(page)).toBeVisible();
        expect(await getTransitionMark(page)).toBe("back");
        await expectOneMoreTransition();
      });

      await test.step("When they go back again", async () => {
        await page.goBack();
      });

      await test.step("Then the home page comes back, and no transition went wrong", async () => {
        await expect(page).toHaveURL("/");
        await expect(
          page
            .getByRole("main")
            .getByRole("region", { name: FEATURED_SECTION }),
        ).toBeVisible();
        expect(await getTransitionMark(page)).toBe("back");
        await expectOneMoreTransition();
        expect(errors).toEqual([]);
      });
    });
  }

  test("Scenario: A visitor who prefers reduced motion gets every view at once", async ({
    page,
  }) => {
    const errors = collectErrors(page);

    await test.step("Given a user who asked for less movement opens the home page", async () => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await openPage(page, "/");
    });

    await test.step("When they open a featured quiz and start it", async () => {
      await openFeaturedQuiz(page);
      await expect(getLandingHeading(page)).toBeVisible();
      await startQuiz(page);
    });

    await test.step("Then the questionnaire is there, no view transition was started and the view is marked as not moving", async () => {
      await expect(getCategories(page)).toBeVisible();
      expect(await getTransitionCount(page)).toBe(0);
      expect(await getTransitionMark(page)).toBe("off");
    });

    await test.step("When they go back", async () => {
      await page.goBack();
    });

    await test.step("Then the landing page is back at once, and nothing went wrong", async () => {
      await expect(getLandingHeading(page)).toBeVisible();
      expect(await getTransitionCount(page)).toBe(0);
      expect(await getTransitionMark(page)).toBe("off");
      expect(errors).toEqual([]);
    });
  });

  test("Scenario: A visitor who stopped the movement gets the next view at once", async ({
    page,
  }) => {
    await test.step("Given a user stopped the movement on the home page", async () => {
      await page.setViewportSize(WINDOWS[0].size);
      await openPage(page, "/");
      await page
        .getByRole("region", { name: FEATURED_SECTION })
        .getByRole("button", { name: STOP })
        .click();
    });

    await test.step("When they open a featured quiz", async () => {
      await openFeaturedQuiz(page);
    });

    await test.step("Then its landing page is there with no view transition", async () => {
      await expect(getLandingHeading(page)).toBeVisible();
      expect(await getTransitionCount(page)).toBe(0);
      expect(await getTransitionMark(page)).toBe("off");
    });
  });
});
