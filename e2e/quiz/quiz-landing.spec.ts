import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import {
  CONSERVATIVE_DESCRIPTION,
  resultSectionsFixture,
  resultSurveyFixture,
} from "../results/result.fixture";
import { mockEuropeanElectionApi } from "../survey/mockEuropeanElectionApi";
import { mockQuizBySlug } from "../survey/mockQuizBySlug";
import { mockSurveyApi } from "../survey/mockSurveyApi";
import { QUIZ_NAME } from "../survey/survey.fixture";
import {
  EUROPEAN_ELECTION_NAME,
  EUROPEAN_ELECTION_SLUG,
} from "../survey/survey-european-election.fixture";
import {
  UNMIGRATED_QUIZ_SLUG,
  unmigratedSurveyFixture,
} from "../survey/survey-unmigrated.fixture";

startWithDecidedConsent();

const LANDING_PATH = "/quizzes/qt-2025";
const RESULTS_HEADING = "Możliwe wyniki";
const SURVEY_PATH = "/surveys/qt-2025";
const LEGACY_SURVEY_PATH = "/surveys/mypolitics/5f2c0d8e1a2b3c4d5e6f7a8b";
const UNKNOWN_LANDING_PATH = "/quizzes/nie-ma-takiego-quizu";
const UNKNOWN_SURVEY_PATH = "/surveys/nie-ma-takiego-quizu";
const UNKNOWN_LEGACY_PATH = `${UNKNOWN_SURVEY_PATH}/abc`;
const NOT_FOUND_HEADING = /to jest błąd 404/i;

test.describe("Feature: The landing page of a quiz", () => {
  test.beforeEach(async ({ page }) => {
    await mockSurveyApi(page);
  });

  test("Scenario: A visitor opens the landing page of a quiz and starts it", async ({
    page,
  }) => {
    await test.step("Given a visitor opens the landing page of a migrated quiz", async () => {
      await openPage(page, LANDING_PATH);
    });

    await test.step("Then they see the name of the quiz, its facts and a link to its questionnaire", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: QUIZ_NAME }),
      ).toBeVisible();
      // The fixture has four questions and takes a minute; its project sends
      // no count of takers, so that chip is left out.
      await expect(
        page.getByRole("main").getByRole("list").first().getByRole("listitem"),
      ).toHaveText(["4 pytania", "ok. 1 min"]);
      // Every quiz of the home page has a landing page, so three of them are
      // offered.
      await expect(
        page
          .locator("section")
          .filter({
            has: page.getByRole("heading", { level: 2, name: "Podobne quizy" }),
          })
          .getByRole("link"),
      ).toHaveCount(3);
      // In the band, under the example result and in the closing band; the
      // band's is on the first screen.
      await expect(
        page.getByRole("link", { name: "Rozwiąż quiz" }),
      ).toHaveCount(3);
      await expect(
        page.getByRole("link", { name: "Rozwiąż quiz" }).first(),
      ).toBeInViewport();
      for (const link of await page
        .getByRole("link", { name: "Rozwiąż quiz" })
        .all()) {
        await expect(link).toHaveAttribute("href", SURVEY_PATH);
      }
    });

    await test.step('When they press "Rozwiąż quiz"', async () => {
      await page.getByRole("link", { name: "Rozwiąż quiz" }).first().click();
    });

    await test.step("Then the questionnaire of the quiz opens", async () => {
      await expect(page).toHaveURL(SURVEY_PATH);
      await expect(
        page.getByRole("main").getByText(QUIZ_NAME, { exact: true }).last(),
      ).toBeVisible();
    });
  });

  test("Scenario: A visitor follows a link to a session of the legacy app", async ({
    page,
  }) => {
    await test.step("Given a visitor is on the landing page", async () => {
      await openPage(page, LANDING_PATH);
      // WebKit aborts a goto made while the page it leaves is still fetching
      // ("interrupted by another navigation"): let the landing page settle.
      await page.waitForLoadState("networkidle");
    });

    await test.step("When they open the legacy address of a session of the quiz", async () => {
      await openPage(page, LEGACY_SURVEY_PATH);
    });

    await test.step("Then the address becomes the questionnaire of the quiz", async () => {
      await expect(page).toHaveURL(SURVEY_PATH);
      await expect(
        page.getByRole("main").getByText(QUIZ_NAME, { exact: true }).last(),
      ).toBeVisible();
    });

    await test.step("And going back leaves the legacy address out of the history", async () => {
      await page.goBack();
      await expect(page).toHaveURL(LANDING_PATH);
    });
  });

  test("Scenario: A visitor opens the addresses of a quiz the app does not have", async ({
    page,
  }) => {
    for (const [path, finalPath] of [
      [UNKNOWN_LANDING_PATH, UNKNOWN_LANDING_PATH],
      [UNKNOWN_LEGACY_PATH, UNKNOWN_SURVEY_PATH],
    ] as const) {
      await test.step(`When they open ${path}`, async () => {
        await openPage(page, path);
      });

      await test.step(`Then they see the not-found page at ${finalPath}`, async () => {
        await expect(
          page.getByRole("heading", { level: 1, name: NOT_FOUND_HEADING }),
        ).toBeVisible();
        await expect(page).toHaveURL(finalPath);
      });
    }
  });

  test("Scenario: A visitor switches between the example results", async ({
    page,
  }) => {
    const examples = page.getByRole("group", { name: "Przykładowe wyniki" });

    await test.step("Given the landing page of an identity quiz, for a visitor who asked for less motion", async () => {
      // The examples do not move by themselves under reduced motion, so the
      // first one stays chosen until the visitor picks another.
      await page.emulateMedia({ reducedMotion: "reduce" });
      await mockSurveyApi(page, resultSurveyFixture, resultSectionsFixture);
      await openPage(page, LANDING_PATH);
    });

    await test.step("Then three example chips stand under the heading, the first one chosen, with its result", async () => {
      await expect(
        page.getByRole("heading", {
          level: 2,
          name: "Tak może wyglądać Twój wynik",
        }),
      ).toBeVisible();
      await expect(examples.getByRole("button")).toHaveText([
        "Liberalny demokrata",
        "Zielony postępowiec",
        "Pragmatyczny centrysta",
      ]);
      await expect(examples.getByRole("button").first()).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      await expect(
        page
          .getByRole("heading", {
            level: 3,
            name: "Liberalny demokrata",
          })
          .first(),
      ).toBeVisible();
      // The quiz's name is the page's one h1; the example's is below it.
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    });

    await test.step("When they choose the third example", async () => {
      await examples
        .getByRole("button", { name: "Pragmatyczny centrysta" })
        .click();
    });

    await test.step("Then its result is shown in place, without leaving the page", async () => {
      await expect(
        page
          .getByRole("heading", {
            level: 3,
            name: "Pragmatyczny centrysta",
          })
          .first(),
      ).toBeVisible();
      await expect(page).toHaveURL(LANDING_PATH);
    });

    await test.step("And under the examples the quiz says what a taker learns: their identity and the comparison", async () => {
      await expect(
        page.getByRole("heading", {
          level: 2,
          name: "Czego się o sobie dowiesz",
        }),
      ).toBeVisible();
      await expect(
        page.getByText("Poznasz tożsamość, która najlepiej Cię opisuje."),
      ).toBeVisible();
      await expect(page.getByText("Porównasz się ze znajomymi.")).toBeVisible();
      await expect(
        page.getByText("Zobaczysz, gdzie stoisz na mapie poglądów."),
      ).toHaveCount(0);
    });

    const results = page.locator("section").filter({
      has: page.getByRole("heading", { level: 2, name: RESULTS_HEADING }),
    });
    const result = results.getByRole("button", {
      name: "Narodowy konserwatysta",
    });

    await test.step("And every result the quiz can give is listed, the identities first", async () => {
      await expect(results.getByRole("listitem")).toHaveText([
        "Zielony postępowiec",
        "Narodowy konserwatysta",
        "Pragmatyczny centrysta",
        "Liberalny demokrata",
        "Zieloni",
        "Nowa Lewica",
        "Prawica",
        "Interwencjonizm",
        "Wolny rynek",
        "Progresywizm",
        "Tradycjonalizm",
      ]);
    });

    await test.step("When they press one of them, then they read what it is", async () => {
      await result.click();
      await expect(
        page.getByRole("dialog").getByText(CONSERVATIVE_DESCRIPTION),
      ).toBeVisible();
    });

    await test.step("And closing it brings them back to the list", async () => {
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(result).toBeFocused();
    });
  });

  test("Scenario: A visitor on a phone keeps the start at hand", async ({
    page,
  }) => {
    const bar = page.locator("[data-away]");

    await test.step("Given a visitor opens the landing page on a phone", async () => {
      await page.setViewportSize({ width: 360, height: 740 });
      await mockSurveyApi(page, resultSurveyFixture, resultSectionsFixture);
      await openPage(page, LANDING_PATH);
    });

    await test.step("Then the band's start is on the first screen, and the bar gives way to it", async () => {
      await expect(
        page.getByRole("link", { name: "Rozwiąż quiz" }).first(),
      ).toBeInViewport();
      await expect(bar).toHaveAttribute("data-away", "true");
      await expect(bar).toHaveAttribute("inert", "");
    });

    await test.step("When they scroll on to the results, away from every start", async () => {
      await page
        .getByRole("heading", { level: 2, name: RESULTS_HEADING })
        .scrollIntoViewIfNeeded();
    });

    await test.step("Then the bar with the start stands at the bottom of the screen", async () => {
      await expect(bar).toHaveAttribute("data-away", "false");
      await expect(
        bar.getByRole("link", { name: "Rozwiąż quiz" }),
      ).toBeVisible();
    });

    await test.step("When they scroll to the end of the page", async () => {
      await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    });

    await test.step("Then the footer is not covered: the page keeps room for the bar", async () => {
      const room = await page.evaluate(
        () => getComputedStyle(document.body).paddingBottom,
      );

      expect(room).toBe("73px");
    });
  });

  test("Scenario: A visitor opens a similar quiz", async ({ page }) => {
    const similar = page.locator("section").filter({
      has: page.getByRole("heading", { level: 2, name: "Podobne quizy" }),
    });

    await test.step("Given a visitor is on the landing page of a social quiz", async () => {
      await mockQuizBySlug(page, {
        slug: "kraje-starozytne",
        title: "Test na kraje starożytne",
      });
      await openPage(page, "/quizzes/kraje-starozytne");
    });

    await test.step("Then three quizzes are offered, the most recommended of its kind first", async () => {
      await expect(similar.getByRole("link")).toHaveCount(3);
      await expect(similar.getByRole("link").first()).toHaveAccessibleName(
        "Quiz Tożsamościowy",
      );
    });

    await test.step("When they open the identity quiz", async () => {
      await similar.getByRole("link", { name: "Quiz Tożsamościowy" }).click();
    });

    await test.step("Then its landing page opens", async () => {
      await expect(page).toHaveURL(LANDING_PATH);
      await expect(
        page.getByRole("heading", { level: 1, name: QUIZ_NAME }),
      ).toBeVisible();
    });
  });

  test("Scenario: Search engines see the landing page and not the questionnaire", async ({
    page,
  }) => {
    const canonical = page.locator('link[rel="canonical"]');
    const robots = page.locator('meta[name="robots"]');

    await test.step("When the landing page of the identity quiz is opened", async () => {
      await openPage(page, LANDING_PATH);
    });

    await test.step("Then it has its own title and description, and one canonical address equal to og:url", async () => {
      await expect(page).toHaveTitle("Quiz Tożsamościowy | myPolitics");
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        "content",
        /^Najbardziej zaawansowany test poglądów politycznych\./,
      );
      await expect(canonical).toHaveCount(1);
      await expect(canonical).toHaveAttribute(
        "href",
        "https://mypolitics.pl/quizzes/qt-2025",
      );
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        "content",
        "https://mypolitics.pl/quizzes/qt-2025",
      );
      await expect(robots).toHaveAttribute("content", "index, follow");
    });

    await test.step("When its questionnaire is opened", async () => {
      await openPage(page, SURVEY_PATH);
    });

    await test.step("Then it is not indexed but followed", async () => {
      await expect(robots).toHaveAttribute("content", "noindex, follow");
    });
  });

  test("Scenario: A quiz without a result page is shown and cannot be started", async ({
    page,
  }) => {
    await test.step("Given a quiz whose result sections are empty, and the app keeps no list for it", async () => {
      await mockSurveyApi(page, unmigratedSurveyFixture, []);
    });

    await test.step("When a visitor opens its landing page", async () => {
      await openPage(page, `/quizzes/${UNMIGRATED_QUIZ_SLUG}`);
    });

    await test.step("Then they see the quiz, without a link to start it", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: QUIZ_NAME }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: "Rozwiąż quiz" }),
      ).toHaveCount(0);
    });

    await test.step("When a visitor opens its questionnaire", async () => {
      await openPage(page, `/surveys/${UNMIGRATED_QUIZ_SLUG}`);
    });

    await test.step("Then they see the not-found page", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: NOT_FOUND_HEADING }),
      ).toBeVisible();
    });
  });

  test("Scenario: A visitor on a phone browses the example results", async ({
    page,
  }) => {
    const examples = page.getByRole("group", { name: "Przykładowe wyniki" });

    await test.step("Given a visitor opens the landing page of an identity quiz on a phone", async () => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width: 360, height: 740 });
      await mockSurveyApi(page, resultSurveyFixture, resultSectionsFixture);
      await openPage(page, LANDING_PATH);
    });

    await test.step("When they scroll to the examples, under the quiz's description", async () => {
      await examples.evaluate((element) =>
        element.scrollIntoView({ block: "center" }),
      );
    });

    await test.step("Then the examples are three big symbols in one row, all in view", async () => {
      await expect(examples.getByRole("button")).toHaveCount(3);

      // The chosen symbol is a little bigger, so the row is measured by the
      // symbols' middles.
      const middles = await examples.getByRole("button").evaluateAll((chips) =>
        chips.map((chip) => {
          const { top, height } = chip.getBoundingClientRect();

          return Math.round(top + height / 2);
        }),
      );

      expect(new Set(middles).size).toBe(1);
      for (const chip of await examples.getByRole("button").all()) {
        await expect(chip).toBeInViewport({ ratio: 1 });
      }
    });

    await test.step("When they choose the last example", async () => {
      await examples.getByRole("button").last().click();
    });

    await test.step("Then that symbol is pressed", async () => {
      const chip = examples.getByRole("button").last();

      await expect(chip).toHaveAttribute("aria-pressed", "true");
      await expect(chip).toBeInViewport();
    });

    await test.step('When they press "Pokaż cały wynik"', async () => {
      await page.getByRole("button", { name: "Pokaż cały wynik" }).click();
    });

    await test.step('Then the rest of the example opens in place, and the control reads "Pokaż mniej"', async () => {
      await expect(
        page.getByRole("button", { name: "Pokaż mniej" }),
      ).toHaveAttribute("aria-expanded", "true");
      await expect(page).toHaveURL(LANDING_PATH);
    });
  });

  test("Scenario: The examples move on by themselves until the visitor picks one", async ({
    page,
  }) => {
    const examples = page.getByRole("group", { name: "Przykładowe wyniki" });

    await test.step("Given the landing page of an identity quiz, on the page's own clock", async () => {
      await page.clock.install();
      await mockSurveyApi(page, resultSurveyFixture, resultSectionsFixture);
      await openPage(page, LANDING_PATH);
      await expect(examples.getByRole("button").first()).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });

    await test.step("When a few seconds pass", async () => {
      await page.clock.fastForward(5000);
    });

    await test.step("Then the second example is chosen by itself", async () => {
      await expect(examples.getByRole("button").nth(1)).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });

    await test.step("When the visitor picks the first one and moves away, and more time passes", async () => {
      await examples.getByRole("button").first().click();
      await page.mouse.move(0, 0);
      await page.clock.fastForward(20_000);
    });

    await test.step("Then the first one stays chosen", async () => {
      await expect(examples.getByRole("button").first()).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });
  });

  test("Scenario: A visitor stops everything that moves on the page and starts it again", async ({
    page,
  }) => {
    const examples = page.getByRole("group", { name: "Przykładowe wyniki" });
    const footer = page.getByRole("contentinfo");

    await test.step("Given the landing page of an identity quiz, on the page's own clock", async () => {
      await page.clock.install();
      await mockSurveyApi(page, resultSurveyFixture, resultSectionsFixture);
      await openPage(page, LANDING_PATH);
      await expect(examples.getByRole("button").first()).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });

    await test.step("When they stop the movement in the footer and time passes", async () => {
      await footer.getByRole("button", { name: "Zatrzymaj ruch" }).click();
      await page.clock.fastForward(20_000);
    });

    await test.step("Then the first example is still chosen", async () => {
      await expect(examples.getByRole("button").first()).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });

    await test.step("When they start it again and a few seconds pass", async () => {
      await footer.getByRole("button", { name: "Wznów ruch" }).click();
      await page.clock.fastForward(5000);
    });

    await test.step("Then the second example is chosen by itself", async () => {
      await expect(examples.getByRole("button").nth(1)).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });
  });

  test("Scenario: With reduced motion the illustrations rest on their last frame at once", async ({
    page,
  }) => {
    await test.step("Given a visitor who asked the system for less motion opens the landing page", async () => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await mockSurveyApi(page, resultSurveyFixture, resultSectionsFixture);
      await openPage(page, LANDING_PATH);
    });

    await test.step("Then the identity's illustration shows its name and match, and the comparison its whole agreement", async () => {
      const identity = page.getByRole("img", { name: /awatar tożsamości/ });
      const comparison = page.getByRole("img", { name: /znajomych/ });

      await identity.scrollIntoViewIfNeeded();
      await expect(identity.locator("[data-shown=true]")).toHaveCount(2);
      await comparison.scrollIntoViewIfNeeded();
      await expect(comparison).toContainText("78%");
    });
  });

  test("Scenario: A visitor opens the landing page of a quiz the API finds by its slug", async ({
    page,
  }) => {
    const surveyPath = `/surveys/${EUROPEAN_ELECTION_SLUG}`;
    const starts = page.getByRole("link", { name: "Rozwiąż quiz" });

    await test.step("Given the API has the European election quiz", async () => {
      await mockEuropeanElectionApi(page);
    });

    await test.step("When a visitor opens its landing page", async () => {
      await openPage(page, `/quizzes/${EUROPEAN_ELECTION_SLUG}`);
    });

    await test.step("Then they see the quiz with its examples, and every start opens its questionnaire", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: EUROPEAN_ELECTION_NAME }),
      ).toBeVisible();
      await expect(
        page.getByRole("group", { name: "Przykładowe wyniki" }),
      ).toBeVisible();
      await expect(starts).toHaveCount(3);
      for (const link of await starts.all()) {
        await expect(link).toHaveAttribute("href", surveyPath);
      }
    });

    await test.step("When they start it", async () => {
      await starts.first().click();
    });

    await test.step("Then its questionnaire opens", async () => {
      await expect(page).toHaveURL(surveyPath);
      await expect(
        page
          .getByRole("main")
          .getByText(EUROPEAN_ELECTION_NAME, { exact: true })
          .last(),
      ).toBeVisible();
    });
  });
});
