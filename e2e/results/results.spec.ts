import { expect, type Locator, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { expectFocusInside } from "../layout/expectFocusInside";
import { openPage } from "../layout/openPage";
import { mockSurveyApi } from "../survey/mockSurveyApi";
import { openFullResult } from "../survey/openFullResult";
import { SURVEY_ID } from "../survey/survey.fixture";
import { mockResultRead, mockResultsApi } from "./mockResultsApi";
import {
  API_ONLY_MODULE_TITLE,
  CONSERVATIVE_DESCRIPTION,
  createFriendResultResponse,
  createResultResponse,
  FRIEND_RESULT_ID,
  IDENTITY_NAMES,
  INTERVENTIONISM_DESCRIPTION,
  LEADER_NAME,
  LOW_MATCH_NOTICE,
  LOW_MATCH_RESULT_ID,
  NO_PARTY_LABEL,
  PARTIAL_IDENTITY_NAME,
  PARTIES_DESCRIPTION,
  RESULT_ID,
  RESULT_QUESTIONS,
  RESULT_QUIZ_NAME,
  resultSectionsFixture,
  resultSectionsWithApiOnlyModuleFixture,
  resultSectionsWithTraitsFixture,
  resultSurveyFixture,
  SECOND_FRIEND_RESULT_ID,
  TRAITS_MODULE_TITLE,
} from "./result.fixture";
import { startWithOwnResult } from "./startWithOwnResult";

startWithDecidedConsent();

const RESULT_PATH = `/results/${RESULT_ID}`;
const QUIZ_PATH = "/surveys/qt-2025";
const NARROW_VIEWPORT = { width: 360, height: 800 };

const getModule = (page: Page, name: string) =>
  page.getByRole("main").getByRole("region", { name, exact: true });

const getButton = (page: Page, name: string) =>
  page.getByRole("main").getByRole("button", { name, exact: true });

// The taker of RESULT_ID has 2 points of 10 for the national conservative:
// the ranking of the result says 20%, and a comparison with that identity
// says the same number, counted the same way.
const CONSERVATIVE_MATCH = "20%";

const getAgreementBar = (page: Page) =>
  page.getByRole("main").getByRole("region", { name: "Zgodność", exact: true });

const getModeTab = (page: Page, name: string) =>
  page
    .getByRole("tablist", { name: "Tryb porównania", exact: true })
    .getByRole("tab", { name, exact: true });

const getViewTab = (page: Page, name: string) =>
  page
    .getByRole("tablist", { name: "Widok porównania", exact: true })
    .getByRole("tab", { name, exact: true });

const getQuestions = (page: Page) =>
  page.getByRole("main").getByRole("list", { name: "Pytania", exact: true });

// The rows of the list of questions: one item per question, with
// everyone's answers in words (the chips of an answer are items too).
const getQuestionRows = (page: Page) =>
  getQuestions(page)
    .getByRole("listitem")
    .filter({ has: page.getByTestId("answer-words") });

// The row of one question.
const getQuestionRow = (page: Page, text: string) =>
  getQuestionRows(page).filter({ hasText: text });

// The marks of the friend on the bars of a module.
const getFriendMarks = (page: Page, module: string) =>
  getModule(page, module).getByRole("img", { name: /porównanie z Znajomy/ });

const getFriendRequests = (requests: string[]) =>
  requests.filter((address) => address.includes(FRIEND_RESULT_ID));

// What moves inside an element right now: running animations and
// transitions, except a change of colour (the hover of a control).
const countMoving = (locator: Locator) =>
  locator.evaluate(
    (element) =>
      element
        .getAnimations({ subtree: true })
        .filter(
          (animation) =>
            animation.playState === "running" &&
            !(
              animation instanceof CSSTransition &&
              /color/.test(animation.transitionProperty)
            ),
        ).length,
  );

const getBox = async (locator: Locator) => {
  const box = await locator.boundingBox();

  if (!box) throw new Error("The element is not drawn");

  return box;
};

const expectResult = async (page: Page) => {
  await expect(
    page.getByRole("heading", { level: 1, name: LEADER_NAME, exact: true }),
  ).toBeVisible();

  for (const name of ["Ideologie", "Tożsamość", "Partie"]) {
    await expect(getModule(page, name)).toBeVisible();
  }
};

const answer = async (
  page: Page,
  question: (typeof RESULT_QUESTIONS)[number],
  text: string,
) => {
  const answers = page.getByRole("group", { name: question.text });

  await expect(answers).toBeVisible();
  await answers.getByRole("button", { name: text, exact: true }).click();
};

test.describe("Feature: Results", () => {
  test("Scenario: A user opens the address of a calculated result", async ({
    page,
  }) => {
    const api = await mockResultsApi(page);

    await test.step("Given a calculated result of the identity quiz", async () => {
      // The mocked API holds the result and the quiz it names.
    });

    await test.step("When the user opens its address", async () => {
      await openPage(page, RESULT_PATH);
    });

    await test.step('Then they see the leading identity in the header and the modules "Ideologie", "Tożsamość" and "Partie"', async () => {
      await expectResult(page);
      await expect(page.getByText("90% pewności")).toBeVisible();
      await expect(
        getModule(page, "Partie").getByText("Zieloni"),
      ).toBeVisible();
      await expect(
        getModule(page, "Partie").getByText("Nowa Lewica"),
      ).toBeVisible();
      await expect(getModule(page, "Partie").getByText("Prawica")).toHaveCount(
        0,
      );
    });

    await test.step("And the name of the quiz stands in its band and under the modules, and titles the document", async () => {
      await expect(
        page.getByRole("main").getByText(RESULT_QUIZ_NAME, { exact: true }),
      ).toHaveCount(2);
      await expect(
        page.getByTestId("results-quiz-band").getByText(RESULT_QUIZ_NAME),
      ).toBeVisible();
      await expect(page).toHaveTitle(RESULT_QUIZ_NAME);
    });

    await test.step("And the band of the quiz takes the quiz again", async () => {
      await expect(
        page
          .getByTestId("results-quiz-band")
          .getByRole("link", { name: "Rozpocznij" }),
      ).toHaveAttribute("href", "/surveys/qt-2025");
    });

    await test.step("And the page may be indexed, under its own address", async () => {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        "content",
        "index, follow",
      );
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        new RegExp(`/results/${RESULT_ID}$`),
      );
    });

    await test.step("And the result was asked for first, then the survey it names, and nothing else", async () => {
      expect(api.requests).toHaveLength(2);
      expect(api.requests[0]).toContain(`/v1/result/${RESULT_ID}`);
      expect(api.requests[1]).toContain(`/v1/survey/${SURVEY_ID}`);
      expect(api.requests[1]).toContain("lang=pl");
    });

    await test.step("And on a wide screen the modules stand in two columns of equal width, each by position", async () => {
      const ideologies = await getBox(getModule(page, "Ideologie"));
      const identity = await getBox(getModule(page, "Tożsamość"));
      const parties = await getBox(getModule(page, "Partie"));

      expect(identity.y).toBe(ideologies.y);
      expect(identity.x).toBeGreaterThan(ideologies.x + ideologies.width);
      expect(identity.width).toBe(ideologies.width);
      expect(parties.x).toBe(ideologies.x);
      expect(parties.y).toBeGreaterThan(ideologies.y + ideologies.height);
    });

    await test.step('When they use the info action of "Partie"', async () => {
      await getButton(page, "Informacje: Partie").click();
    });

    await test.step("Then a dialog shows the title, an illustration of how a ranking works, and the description of the module under it: parties linked to an identity have no percents to play with", async () => {
      const dialog = page.getByRole("dialog", { name: "Partie" });
      const illustration = dialog.getByRole("list", {
        name: "Ranking: paski od najbliższej do najdalszej orientacji.",
      });

      await expect(dialog).toBeVisible();
      await expect(illustration).toBeVisible();
      await expect(dialog.getByText(PARTIES_DESCRIPTION)).toBeVisible();
      expect((await getBox(illustration)).y).toBeLessThan(
        (await getBox(dialog.getByText(PARTIES_DESCRIPTION))).y,
      );
      await expect(
        dialog.getByRole("button", { name: "Zdecydowanie za" }),
      ).toHaveCount(0);
    });

    await test.step("When they close the dialog", async () => {
      await page
        .getByRole("dialog")
        .getByRole("button", { name: "Zamknij okno" })
        .click();
    });

    await test.step("Then the dialog is gone and the focus is back on the info action", async () => {
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(getButton(page, "Informacje: Partie")).toBeFocused();
    });

    await test.step('When they use the info action of "Tożsamość", whose author wrote no description', async () => {
      await getButton(page, "Informacje: Tożsamość").click();
    });

    await test.step("Then the dialog shows whom they are the closest to, and what the percent makes", async () => {
      const dialog = page.getByRole("dialog", { name: "Tożsamość" });

      await expect(dialog).toBeVisible();
      await expect(
        dialog.getByRole("img", { name: `${LEADER_NAME}: 90%` }),
      ).toBeVisible();
      await expect(dialog.getByRole("status")).toContainText(
        `1. miejsce: ${LEADER_NAME}`,
      );
      await expect(dialog.getByRole("status")).toContainText(
        "Od 80% dopasowanie jest pełne.",
      );
    });

    await test.step("And it asks for no sample answers", async () => {
      await expect(
        page
          .getByRole("dialog", { name: "Tożsamość" })
          .getByRole("button", { name: "Zdecydowanie przeciw" }),
      ).toHaveCount(0);
    });

    await test.step("When they close it, the dialog is gone", async () => {
      await page
        .getByRole("dialog")
        .getByRole("button", { name: "Zamknij okno" })
        .click();
      await expect(page.getByRole("dialog")).toHaveCount(0);
    });

    await test.step("When the screen is narrow", async () => {
      await page.setViewportSize(NARROW_VIEWPORT);
    });

    await test.step("Then every module stands in one column, by position, with no sideways scroll", async () => {
      const ideologies = await getBox(getModule(page, "Ideologie"));
      const identity = await getBox(getModule(page, "Tożsamość"));
      const parties = await getBox(getModule(page, "Partie"));

      expect(identity.x).toBe(ideologies.x);
      expect(parties.x).toBe(ideologies.x);
      expect(identity.y).toBeGreaterThan(ideologies.y + ideologies.height);
      expect(parties.y).toBeGreaterThan(identity.y + identity.height);
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth,
        ),
      ).toBe(true);
    });

    await test.step('When they choose the tab "Tryb porównania"', async () => {
      await page.getByRole("tab", { name: "Tryb porównania" }).click();
    });

    await test.step("Then they see the mode selector with their own result identifier, in place of the modules", async () => {
      const panel = page.getByRole("tabpanel", {
        name: "Tryb porównania",
        exact: true,
      });

      await expect(getModeTab(page, "Ze znajomym")).toHaveAttribute(
        "aria-selected",
        "true",
      );
      await expect(panel.getByText(RESULT_ID, { exact: true })).toBeVisible();
      await expect(getModule(page, "Ideologie")).toHaveCount(0);
      await expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth,
        ),
      ).toBe(true);
    });
  });

  test("Scenario: A user waits for their result", async ({ page }) => {
    await mockResultsApi(page);

    let releaseSurvey = () => undefined as void;
    const surveyHeld = new Promise<void>((resolve) => {
      releaseSurvey = resolve;
    });

    await test.step("Given a calculated result whose quiz takes a while to arrive", async () => {
      // Registered after the mock, so asked first: it holds the read of the
      // quiz, then lets the mock answer it.
      await page.route("**/v1/survey/**", async (route) => {
        await surveyHeld;
        await route.fallback();
      });
    });

    await test.step("When the user opens its address", async () => {
      await openPage(page, RESULT_PATH);
    });

    await test.step("Then the shape of the result stands in for it, and says that it is loading", async () => {
      const status = page.getByRole("main").getByRole("status");

      await expect(status).toHaveText("Wczytujemy wynik…");
      expect((await getBox(status)).height).toBeGreaterThan(400);
      await expect(
        page.getByRole("heading", { level: 1, name: LEADER_NAME }),
      ).toHaveCount(0);
    });

    await test.step("When the quiz arrives", async () => {
      releaseSurvey();
    });

    await test.step("Then the result takes its place", async () => {
      await expectResult(page);
      await expect(page.getByRole("main").getByRole("status")).toHaveCount(0);
    });
  });

  test("Scenario: A user opens the ranking of a module, and the card moves to its new height", async ({
    page,
  }) => {
    const identity = getModule(page, "Tożsamość");

    await test.step("Given a user reads their result", async () => {
      await mockResultsApi(page);
      await openPage(page, RESULT_PATH);
      await expectResult(page);
    });

    await test.step('When they open the ranking of "Tożsamość"', async () => {
      await identity.getByRole("button", { name: "Ranking" }).click();
    });

    await test.step("Then the card moves to its new height, and the ranking fades in", async () => {
      expect(await countMoving(identity)).toBeGreaterThan(0);
      await expect(identity.getByText("Narodowy konserwatysta")).toBeVisible();
      await expect.poll(() => countMoving(identity)).toBe(0);
    });
  });

  test("Scenario: A user switches between the tabs of the result, and the bars and cards stay as they are", async ({
    page,
  }) => {
    // What moves in the shown tab right now, besides the fade of the panel
    // itself: the height of a card, a bar, a mark.
    const countMovingInPanel = () =>
      page.evaluate(() => {
        const panel = document.querySelector('[role="tabpanel"]:not([hidden])');

        return (panel?.getAnimations({ subtree: true }) ?? []).filter(
          (animation) =>
            !(
              animation instanceof CSSTransition &&
              animation.transitionProperty === "opacity"
            ),
        ).length;
      });

    await test.step("Given a user reads a result this browser did not hand in", async () => {
      await mockResultsApi(page);
      await openPage(page, RESULT_PATH);
      await expectResult(page);
    });

    await test.step('When they choose "Tryb porównania" and then "Ten wynik" again', async () => {
      await page.getByRole("tab", { name: "Tryb porównania" }).click();
      await page.getByRole("tab", { name: "Ten wynik" }).click();
      await expectResult(page);
    });

    await test.step("Then no bar and no card moves: each is drawn at its value and its height at once", async () => {
      expect(await countMovingInPanel()).toBe(0);
    });
  });

  test("Scenario: A user who asked for less motion opens the ranking of a module", async ({
    page,
  }) => {
    const identity = getModule(page, "Tożsamość");

    await test.step("Given a user who asked the system for less motion reads their result", async () => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await mockResultsApi(page);
      await openPage(page, RESULT_PATH);
      await expectResult(page);
    });

    await test.step('When they open the ranking of "Tożsamość"', async () => {
      await identity.getByRole("button", { name: "Ranking" }).click();
    });

    await test.step("Then nothing in the card moves: the ranking is there at once", async () => {
      expect(await countMoving(identity)).toBe(0);
      await expect(identity.getByText("Narodowy konserwatysta")).toBeVisible();
    });
  });

  test("Scenario: A user reads the details of an orientation on a bar", async ({
    page,
  }) => {
    const mark = () =>
      getModule(page, "Ideologie").getByRole("button", {
        name: "Szczegóły: Interwencjonizm",
      });

    await test.step("Given a user reads their result", async () => {
      await mockResultsApi(page);
      await openPage(page, RESULT_PATH);
      await expectResult(page);
    });

    await test.step('When they press the mark of "Interwencjonizm" on the economic axis', async () => {
      await mark().click();
    });

    await test.step("Then a dialog shows its name and its description", async () => {
      const dialog = page.getByRole("dialog", { name: "Interwencjonizm" });

      await expectFocusInside(dialog);
      await expect(dialog.getByText(INTERVENTIONISM_DESCRIPTION)).toBeVisible();
    });

    await test.step("When they close it with Escape, the focus is back on the mark", async () => {
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(mark()).toBeFocused();
    });
  });

  test("Scenario: A user reads the details of a trait they earned", async ({
    page,
  }) => {
    const trait = () =>
      getModule(page, TRAITS_MODULE_TITLE).getByRole("button", {
        name: "Interwencjonizm",
      });

    await test.step("Given a user reads their result, which has a traits module", async () => {
      await mockResultsApi(page, { sections: resultSectionsWithTraitsFixture });
      await openPage(page, RESULT_PATH);
      await expectResult(page);
      await expect(getModule(page, TRAITS_MODULE_TITLE)).toBeVisible();
    });

    await test.step('When they reach the trait "Interwencjonizm" with the keyboard and open it', async () => {
      await trait().focus();
      await page.keyboard.press("Enter");
    });

    await test.step("Then a dialog shows its name and its description", async () => {
      const dialog = page.getByRole("dialog", { name: "Interwencjonizm" });

      await expectFocusInside(dialog);
      await expect(dialog.getByText(INTERVENTIONISM_DESCRIPTION)).toBeVisible();
    });

    await test.step("When they close it with Escape, the focus is back on the trait", async () => {
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(trait()).toBeFocused();
    });
  });

  test("Scenario: A user compares their result with an orientation from its card", async ({
    page,
  }) => {
    const identity = getModule(page, "Tożsamość");

    await test.step("Given a user reads their result with the ranking of identities open", async () => {
      await mockResultsApi(page);
      await startWithOwnResult(page, RESULT_ID);
      await openPage(page, RESULT_PATH);
      await expectResult(page);
      await identity.getByRole("button", { name: "Ranking" }).click();
      await expect(
        identity.getByRole("img", {
          name: `Narodowy konserwatysta: ${CONSERVATIVE_MATCH}`,
        }),
      ).toBeVisible();
    });

    await test.step('When they reach the mark of "Narodowy konserwatysta" with the keyboard and open it', async () => {
      const mark = identity.getByRole("button", {
        name: "Szczegóły: Narodowy konserwatysta",
      });

      await mark.focus();
      await page.keyboard.press("Enter");
    });

    await test.step('Then its card shows its name and description, and offers "Porównaj"', async () => {
      const card = page.getByRole("dialog", {
        name: "Narodowy konserwatysta",
      });

      await expect(card).toBeVisible();
      await expect(card.getByText(CONSERVATIVE_DESCRIPTION)).toBeVisible();
      await expect(
        card.getByRole("button", { name: "Porównaj" }),
      ).toBeVisible();
    });

    await test.step('When they press "Porównaj"', async () => {
      await page
        .getByRole("dialog")
        .getByRole("button", { name: "Porównaj" })
        .click();
    });

    await test.step("Then the comparison tab shows the comparison with that identity", async () => {
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(
        page.getByRole("tab", { name: "Tryb porównania", exact: true }),
      ).toHaveAttribute("aria-selected", "true");
      // The summary of #317 in place of the agreement bar: the two names and
      // the score said to the taker.
      await expect(getAgreementBar(page)).toContainText(
        "Ty i Narodowy konserwatysta",
      );
      await expect(
        getAgreementBar(page).getByText(`Dopasowanie ${CONSERVATIVE_MATCH}`, {
          exact: true,
        }),
      ).toBeVisible();
      await expect(getButton(page, "Cofnij porównanie")).toBeVisible();
    });
  });

  test("Scenario: A user with a weak match opens their result", async ({
    page,
  }) => {
    await mockResultsApi(page);

    await test.step("Given a calculated result in which the closest identity has 40 of 100", async () => {
      // The mocked API holds it, and the quiz has a notice for a low match but
      // no setting of its own.
    });

    await test.step("When the user opens its address", async () => {
      await openPage(page, `/results/${LOW_MATCH_RESULT_ID}`);
    });

    await test.step("Then the header names the closest identity, with its confidence and the notice of the quiz", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: LEADER_NAME, exact: true }),
      ).toBeVisible();
      await expect(page.getByText("40% pewności")).toBeVisible();
      await expect(
        page.getByRole("main").getByText(LOW_MATCH_NOTICE, { exact: true }),
      ).toBeVisible();
    });

    await test.step("And the identity card names it with its match", async () => {
      await expect(
        getModule(page, "Tożsamość").getByRole("img", {
          name: `${LEADER_NAME}: 40%`,
          exact: true,
        }),
      ).toBeVisible();
    });

    await test.step("And the parties card lists the parties linked to that identity, as the old site did", async () => {
      const parties = getModule(page, "Partie");

      await expect(parties.getByText("Zieloni", { exact: true })).toBeVisible();
      await expect(
        parties.getByText("Nowa Lewica", { exact: true }),
      ).toBeVisible();
      await expect(parties.getByText("Prawica", { exact: true })).toHaveCount(
        0,
      );
      await expect(
        parties.getByText(NO_PARTY_LABEL, { exact: true }),
      ).toHaveCount(0);
    });

    await test.step("And nothing is cut on a narrow screen", async () => {
      await page.setViewportSize(NARROW_VIEWPORT);
      await expect(
        page.getByRole("main").getByText(LOW_MATCH_NOTICE, { exact: true }),
      ).toBeVisible();
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth,
        ),
      ).toBe(true);
    });
  });

  test("Scenario: A user compares their result with a friend's", async ({
    page,
  }) => {
    const api = await mockResultsApi(page);

    await test.step("Given a user is on their result and has a friend's result identifier of the same quiz", async () => {
      await startWithOwnResult(page, RESULT_ID);
      await openPage(page, RESULT_PATH);
      await expectResult(page);
    });

    await test.step('When they open "Tryb porównania" and paste it', async () => {
      await page
        .getByRole("tab", { name: "Tryb porównania", exact: true })
        .click();
      await page
        .getByRole("textbox", {
          name: "Identyfikator wyników znajomego",
          exact: true,
        })
        .fill(` ${FRIEND_RESULT_ID} `);
    });

    await test.step("Then they see the summary: the two of them, how much they agree, and the way out", async () => {
      const bar = getAgreementBar(page);

      await expect(bar).toBeVisible();
      await expect(bar).toContainText("Ty i Znajomy");
      // The two chose the same answer of one question of two.
      await expect(
        bar.getByText("Zgadzacie się w 50%", { exact: true }),
      ).toBeVisible();
      await expect(getButton(page, "Cofnij porównanie")).toBeVisible();
    });

    await test.step("And every module with the friend's marks", async () => {
      for (const name of ["Ideologie", "Tożsamość", "Partie"]) {
        await expect(getModule(page, name)).toBeVisible();
        await expect(getFriendMarks(page, name).first()).toBeVisible();
      }

      await expect(getFriendMarks(page, "Ideologie")).toHaveCount(2);
      // The parties stay the ones of the taker's identity, with the friend's
      // values for them.
      await expect(
        getModule(page, "Partie").getByRole("img", {
          name: "porównanie z Znajomy: 50%",
          exact: true,
        }),
      ).toBeVisible();
      await expect(getModule(page, "Partie").getByText("Prawica")).toHaveCount(
        0,
      );
    });

    await test.step('And a choice of three views, "Wyniki" chosen', async () => {
      await expect(getViewTab(page, "Wyniki")).toHaveAttribute(
        "aria-selected",
        "true",
      );
      await expect(getViewTab(page, "Pytania")).toBeVisible();
      await expect(getViewTab(page, "Podsumowanie")).toBeVisible();
    });

    await test.step('When they choose "Pytania"', async () => {
      await getViewTab(page, "Pytania").click();
      await expect(getQuestionRows(page)).toHaveCount(RESULT_QUESTIONS.length);
    });

    await test.step("Then each question shows their own answer and the friend's, in place of the modules", async () => {
      const row = getQuestionRow(page, RESULT_QUESTIONS[1].text);

      await expect(row.getByTestId("answer-words")).toHaveText(
        "Ty: Częściowo za. Znajomy: Zdecydowanie przeciw.",
      );
      await expect(
        row.getByRole("img", { name: "Niezgodność", exact: true }),
      ).toBeVisible();
      await expect(row.getByRole("button")).toHaveCount(0);
      await expect(getModule(page, "Ideologie")).toHaveCount(0);
    });

    await test.step('When they choose "Podsumowanie"', async () => {
      await getViewTab(page, "Podsumowanie").click();
    });

    await test.step('Then "Najbliższy wynik" shows the result each of the two is closest to, then where they agree and differ', async () => {
      const closest = getModule(page, "Najbliższy wynik");

      await expect(closest).toBeVisible();
      await expect(
        closest.getByRole("img", { name: "Ty", exact: true }),
      ).toBeVisible();
      await expect(
        closest.getByRole("img", { name: "Znajomy", exact: true }),
      ).toBeVisible();
      await expect(getModule(page, "Tu się zgadzacie")).toBeVisible();
      await expect(getModule(page, "Tu się różnicie")).toBeVisible();
      await expect(getModule(page, "Ideologie")).toHaveCount(0);
    });

    await test.step('When they choose "Wyniki" again', async () => {
      await getViewTab(page, "Wyniki").click();
      await expect(getFriendMarks(page, "Ideologie")).toHaveCount(2);
    });

    await test.step("Then the friend's result was asked for once, and is not in the address", async () => {
      expect(getFriendRequests(api.requests)).toHaveLength(1);
      await expect(page).toHaveURL(RESULT_PATH);
    });

    await test.step('When they go to "Twoje wyniki" and back', async () => {
      await page
        .getByRole("tab", { name: "Twoje wyniki", exact: true })
        .click();
      await expect(getFriendMarks(page, "Ideologie")).toHaveCount(0);
      await page
        .getByRole("tab", { name: "Tryb porównania", exact: true })
        .click();
    });

    await test.step("Then the comparison is still running, and nothing was asked for again", async () => {
      await expect(getAgreementBar(page)).toBeVisible();
      await expect(getFriendMarks(page, "Ideologie")).toHaveCount(2);
      expect(getFriendRequests(api.requests)).toHaveLength(1);
    });

    await test.step("When they end the comparison", async () => {
      await getButton(page, "Cofnij porównanie").click();
    });

    await test.step("Then they see the mode selector again, on the friend mode, with an empty field", async () => {
      await expect(getAgreementBar(page)).toHaveCount(0);
      await expect(getModeTab(page, "Ze znajomym")).toHaveAttribute(
        "aria-selected",
        "true",
      );
      await expect(
        page.getByRole("textbox", {
          name: "Identyfikator wyników znajomego",
          exact: true,
        }),
      ).toHaveValue("");
    });
  });

  test("Scenario: A user compares the result of somebody else, and is not named in the comparison", async ({
    page,
  }) => {
    await mockResultsApi(page);

    const getNames = () => getAgreementBar(page).getByTestId("summary-names");

    await test.step("Given a user is on the comparison tab of a result this browser did not hand in", async () => {
      await openPage(page, RESULT_PATH);
      await expectResult(page);
      await page
        .getByRole("tab", { name: "Tryb porównania", exact: true })
        .click();
    });

    await test.step("When they enter the identifier of another result", async () => {
      await page
        .getByRole("textbox", {
          name: "Identyfikator wyników znajomego",
          exact: true,
        })
        .fill(FRIEND_RESULT_ID);
    });

    await test.step("Then the two go by neutral names, and the user can join", async () => {
      await expect(getNames()).toHaveText("Znajomy A i Znajomy B");
      await expect(
        getAgreementBar(page).getByText("Zgadzają się w 50%", { exact: true }),
      ).toBeVisible();
      await expect(getModule(page, "Dołącz do porównania")).toBeVisible();
    });

    await test.step("When they end it and choose an orientation", async () => {
      await getButton(page, "Cofnij porównanie").click();
      await getModeTab(page, "Z orientacją").click();
      await getButton(page, "Pragmatyczny centrysta").click();
    });

    await test.step("Then the person of the result has a neutral name there too", async () => {
      await expect(getNames()).toHaveText("Znajomy i Pragmatyczny centrysta");
      await expect(getModule(page, "Dołącz do porównania")).toHaveCount(0);
    });
  });

  test("Scenario: A user compares their result with two friends, renames one and finds them again after a reload", async ({
    page,
  }) => {
    await mockResultsApi(page);

    const getFriends = () =>
      getAgreementBar(page).getByRole("list", {
        name: "Znajomi w porównaniu",
        exact: true,
      });

    await test.step("Given a user compares their result with a friend", async () => {
      await startWithOwnResult(page, RESULT_ID);
      await openPage(page, RESULT_PATH);
      await expectResult(page);
      await page
        .getByRole("tab", { name: "Tryb porównania", exact: true })
        .click();
      await page
        .getByRole("textbox", {
          name: "Identyfikator wyników znajomego",
          exact: true,
        })
        .fill(FRIEND_RESULT_ID);
      await expect(getAgreementBar(page)).toContainText("Ty i Znajomy");
    });

    await test.step("When they add a second friend through the place for one more person", async () => {
      await getButton(page, "Dodaj osobę").click();
      await page
        .getByRole("region", { name: "Dodaj znajomego", exact: true })
        .getByRole("textbox", {
          name: "Identyfikator wyników znajomego",
          exact: true,
        })
        .fill(LOW_MATCH_RESULT_ID);
    });

    await test.step("Then the summary has the three of them, and the friends by letter", async () => {
      await expect(getAgreementBar(page)).toContainText("Ty i 2 osoby");
      // The taker and the friend agree on 50%, the taker and the second
      // friend, who chose the same answers, on 100%, the friends on 50%.
      await expect(
        getAgreementBar(page).getByText("Zgadzacie się w 67%", { exact: true }),
      ).toBeVisible();
      await expect(getFriends().getByRole("listitem")).toHaveText([
        "Znajomy A",
        "Znajomy B",
      ]);
    });

    await test.step("When they rename the second friend with the keyboard", async () => {
      await getButton(page, "Zmień nazwę: Znajomy B").click();
      await page
        .getByRole("textbox", { name: "Nazwa: Znajomy B", exact: true })
        .fill("Ola");
      await page.keyboard.press("Enter");
      await expect(getButton(page, "Zmień nazwę: Ola")).toBeFocused();
    });

    await test.step("And they reload the page and open the comparison again", async () => {
      await page.reload();
      await expectResult(page);
      await page
        .getByRole("tab", { name: "Tryb porównania", exact: true })
        .click();
    });

    await test.step("Then the two friends are back, with the name given", async () => {
      await expect(getFriends().getByRole("listitem")).toHaveText([
        "Znajomy A",
        "Ola",
      ]);
      await expect(page).toHaveURL(RESULT_PATH);
    });
  });

  test("Scenario: A user compares a group and opens a pair", async ({
    page,
  }) => {
    await mockResultsApi(page);

    const addFriend = async (resultId: string) => {
      await getButton(page, "Dodaj osobę").click();
      await page
        .getByRole("region", { name: "Dodaj znajomego", exact: true })
        .getByRole("textbox", {
          name: "Identyfikator wyników znajomego",
          exact: true,
        })
        .fill(resultId);
    };

    const getPairs = () => getModule(page, "Matryca zgodności");

    await test.step("Given a user compares their result with two friends", async () => {
      await startWithOwnResult(page, RESULT_ID);
      await openPage(page, RESULT_PATH);
      await expectResult(page);
      await page
        .getByRole("tab", { name: "Tryb porównania", exact: true })
        .click();
      await page
        .getByRole("textbox", {
          name: "Identyfikator wyników znajomego",
          exact: true,
        })
        .fill(FRIEND_RESULT_ID);
      await expect(getAgreementBar(page)).toContainText("Ty i Znajomy");
      await addFriend(LOW_MATCH_RESULT_ID);
      await expect(getAgreementBar(page)).toContainText("Ty i 2 osoby");
    });

    await test.step("When they add a third friend", async () => {
      await addFriend(SECOND_FRIEND_RESULT_ID);
    });

    await test.step("Then the summary has the four of them", async () => {
      await expect(getAgreementBar(page)).toContainText("Ty i 3 osoby");
    });

    await test.step('And the bar of the identity in "Tożsamość" has a marker for each friend, as the axes do', async () => {
      const identity = getModule(page, "Tożsamość");

      await expect(
        identity.getByTestId("universal-axis-group-marker"),
      ).toHaveCount(3);
      await expect(
        identity.getByTestId("universal-axis-comparison-image"),
      ).toHaveCount(0);
    });

    await test.step('When they choose "Podsumowanie"', async () => {
      await getViewTab(page, "Podsumowanie").click();
    });

    await test.step('Then "Matryca zgodności" has every pair, and "Najbliższy wynik" everyone', async () => {
      await expect(getPairs()).toBeVisible();
      await expect(getPairs().getByTestId("pair-matrix-cell")).toHaveCount(6);
      await expect(
        getModule(page, "Najbliższy wynik").getByTestId("person-avatar"),
      ).toHaveCount(4);
    });

    await test.step("When they open the cell of the first two friends", async () => {
      // The two chose the same answer of one question of two.
      await getPairs()
        .getByRole("button", {
          name: "Znajomy A i Znajomy B: 50%",
          exact: true,
        })
        .click();
    });

    await test.step("Then they see the comparison of those two, with nobody as Ty", async () => {
      const bar = getAgreementBar(page);

      await expect(bar.getByTestId("summary-names")).toHaveText(
        "Znajomy A i Znajomy B",
      );
      await expect(
        bar.getByText("Zgadzają się w 50%", { exact: true }),
      ).toBeVisible();
      await expect(getPairs()).toHaveCount(0);
      await expect(getViewTab(page, "Podsumowanie")).toHaveAttribute(
        "aria-selected",
        "true",
      );
      await expect(
        getModule(page, "Najbliższy wynik").getByTestId("person-avatar"),
      ).toHaveCount(2);
    });

    await test.step("When they go back to the group", async () => {
      await getButton(page, "Wróć do grupy").click();
    });

    await test.step("Then the group is as they left it", async () => {
      await expect(getAgreementBar(page)).toContainText("Ty i 3 osoby");
      await expect(getPairs().getByTestId("pair-matrix-cell")).toHaveCount(6);
    });
  });

  test("Scenario: A user saves the comparison as a link and someone adds their result", async ({
    page,
    browser,
  }) => {
    await mockResultsApi(page);
    // The clipboard is the browser's: the copy is kept in the page instead,
    // the same way in every browser.
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          writeText: async (text: string) => {
            sessionStorage.setItem("e2e:copied", text);
          },
        },
      });
    });

    let link = "";

    await test.step("Given a user compares their result with a friend they named and copies the link", async () => {
      await startWithOwnResult(page, RESULT_ID);
      await openPage(page, RESULT_PATH);
      await expectResult(page);
      await page
        .getByRole("tab", { name: "Tryb porównania", exact: true })
        .click();
      await page
        .getByRole("textbox", {
          name: "Identyfikator wyników znajomego",
          exact: true,
        })
        .fill(FRIEND_RESULT_ID);
      await expect(getAgreementBar(page)).toContainText("Ty i Znajomy");
      await getButton(page, "Zmień nazwę: Znajomy").click();
      await page
        .getByRole("textbox", { name: "Nazwa: Znajomy", exact: true })
        .fill("Ola");
      await page.keyboard.press("Enter");
      await expect(getAgreementBar(page)).toContainText("Ty i Ola");
      await getButton(page, "Zapisz jako link").click();
      await expect(getButton(page, "Link skopiowany")).toBeVisible();

      const copied = await page.evaluate(() =>
        sessionStorage.getItem("e2e:copied"),
      );
      const address = new URL(copied ?? "");

      expect(address.pathname).toBe(RESULT_PATH);
      expect(address.searchParams.get("compare")).toBe(
        `${RESULT_ID}.${FRIEND_RESULT_ID}`,
      );
      expect(address.searchParams.getAll("name")).toEqual(["", "Ola"]);
      link = `${address.pathname}${address.search}`;
    });

    await test.step("And after a moment the control offers the link again", async () => {
      await expect(getButton(page, "Zapisz jako link")).toBeVisible();
    });

    // A fresh context: nothing of the first person's browser.
    const guestContext = await browser.newContext({
      baseURL: test.info().project.use.baseURL,
      viewport: page.viewportSize(),
    });
    const guest = await guestContext.newPage();

    await mockResultsApi(guest);
    // The other person took the quiz in their own browser before: their
    // result is one this browser handed in.
    await startWithOwnResult(guest, LOW_MATCH_RESULT_ID);

    await test.step("When another person opens it in a browser of their own", async () => {
      await openPage(guest, link);
    });

    await test.step("Then they see the two by the names of the link, nobody being Ty, and an offer to join", async () => {
      const bar = getAgreementBar(guest);

      await expect(bar.getByTestId("summary-names")).toHaveText(
        "Znajomy A i Ola",
      );
      await expect(
        bar.getByText("Zgadzają się w 50%", { exact: true }),
      ).toBeVisible();
      await expect(
        guest.getByRole("region", {
          name: "Dołącz do porównania",
          exact: true,
        }),
      ).toBeVisible();
      // A result may be indexed, also opened with a link: its canonical
      // address is the result's own, without the link.
      await expect(guest.locator('meta[name="robots"]')).toHaveAttribute(
        "content",
        "index, follow",
      );
      await expect(guest.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        /\/results\/[^?]+$/,
      );
    });

    await test.step("When they add their own result", async () => {
      await guest
        .getByRole("link", { name: "Dodaj swój wynik", exact: true })
        .click();
    });

    await test.step("Then they see the three people, themselves as Ty, and the overall agreement", async () => {
      const bar = getAgreementBar(guest);

      await expect(bar).toContainText("Ty i 2 osoby");
      // Their answers are the first person's: 100%; each of them and the
      // friend: 50%.
      await expect(
        bar.getByText("Zgadzacie się w 67%", { exact: true }),
      ).toBeVisible();
      await expect(
        bar
          .getByRole("list", { name: "Znajomi w porównaniu", exact: true })
          .getByRole("listitem"),
      ).toHaveText(["Znajomy A", "Ola"]);
      await expect(guest).toHaveURL(`/results/${LOW_MATCH_RESULT_ID}`);
    });

    await guestContext.close();
  });

  test("Scenario: A person who has not taken the quiz opens a comparison link, takes it and joins", async ({
    page,
  }) => {
    // The scenario waits out the stay of the loader.
    test.setTimeout(60_000);

    const api = await mockSurveyApi(
      page,
      resultSurveyFixture,
      resultSectionsFixture,
    );

    // The two results of the link, and this person's own once it is stored.
    await mockResultRead(page, (resultId) => {
      if (resultId === FRIEND_RESULT_ID) return createFriendResultResponse();

      return resultId === RESULT_ID ||
        api.results.some(
          (result) => (result as { sessionId: string }).sessionId === resultId,
        )
        ? createResultResponse(resultId)
        : undefined;
    });

    await test.step("Given a person with no result of the quiz opens the comparison of two people", async () => {
      await openPage(
        page,
        `${RESULT_PATH}?compare=${RESULT_ID}.${FRIEND_RESULT_ID}&name=&name=Ola`,
      );
      await expect(
        getAgreementBar(page).getByTestId("summary-names"),
      ).toHaveText("Znajomy A i Ola");
    });

    await test.step("When they choose to take the quiz and join", async () => {
      await page
        .getByRole("region", { name: "Dołącz do porównania", exact: true })
        .getByRole("link", { name: "Rozwiąż quiz i dołącz", exact: true })
        .click();
    });

    await test.step("And they take the quiz to its full result", async () => {
      const [firstQuestion, lastQuestion] = RESULT_QUESTIONS;

      await getButton(page, "Pomiń").click();
      await answer(page, firstQuestion, "Zdecydowanie za");
      await answer(page, lastQuestion, "Częściowo za");
      await expect(
        page.getByRole("heading", { name: "Twoja tożsamość" }),
      ).toBeVisible();
      await getButton(page, "Pomiń").click();
      await expect(
        page.getByRole("heading", { name: "Zapisz swoje wyniki!" }),
      ).toBeVisible();
      await getButton(page, "Pomiń").click();
      await openFullResult(page);
    });

    await test.step("Then they are compared with the two people of the link, as Ty", async () => {
      const bar = getAgreementBar(page);

      await expect(bar).toContainText("Ty i 2 osoby");
      // Their answers are the first person's: 100%; each of them and the
      // friend: 50%.
      await expect(
        bar.getByText("Zgadzacie się w 67%", { exact: true }),
      ).toBeVisible();
      await expect(
        bar
          .getByRole("list", { name: "Znajomi w porównaniu", exact: true })
          .getByRole("listitem"),
      ).toHaveText(["Znajomy A", "Ola"]);
    });

    await test.step("And the address is their own result's, without the link", async () => {
      const { sessionId } = api.results[0] as { sessionId: string };

      await expect(page).toHaveURL(`/results/${sessionId}`);
    });
  });

  test("Scenario: A user compares their result with an orientation of the quiz", async ({
    page,
  }) => {
    const api = await mockResultsApi(page);

    await test.step("Given a user is on the comparison tab of their result", async () => {
      await startWithOwnResult(page, RESULT_ID);
      await openPage(page, RESULT_PATH);
      await expectResult(page);
      await page
        .getByRole("tab", { name: "Tryb porównania", exact: true })
        .click();
    });

    await test.step('When they choose "Z orientacją", the comparison with an orientation', async () => {
      await getModeTab(page, "Z orientacją").click();
    });

    await test.step("Then the list offers the identities of the quiz, which its header is pointed at, and no ideology", async () => {
      // The rows are sorted by the agreement they would give, and say it
      // beside the name: the names are checked, in any order.
      const names = page.getByRole("main").getByTestId("orientation-name");

      await expect(names).toHaveCount(IDENTITY_NAMES.length);
      for (const name of IDENTITY_NAMES) {
        await expect(names.filter({ hasText: name })).toHaveCount(1);
      }
    });

    await test.step("When they search for an orientation by name", async () => {
      await page
        .getByRole("searchbox", { name: "Szukaj po nazwie", exact: true })
        .fill("NARO");
    });

    await test.step("Then the list is narrowed to it", async () => {
      await expect(
        page.getByRole("main").getByTestId("orientation-name"),
      ).toHaveText(["Narodowy konserwatysta"]);
    });

    await test.step("When they pick it", async () => {
      await getButton(page, "Narodowy konserwatysta").click();
    });

    await test.step("Then they see the summary with the orientation and the score, and nothing was asked of the API", async () => {
      const bar = getAgreementBar(page);

      // The number is the one the ranking of the result gives the identity,
      // not the share of matching answers, which is 0% here: the taker chose
      // another answer in both questions.
      await expect(bar).toContainText("Ty i Narodowy konserwatysta");
      await expect(
        bar.getByText(`Dopasowanie ${CONSERVATIVE_MATCH}`, { exact: true }),
      ).toBeVisible();
      await expect(getButton(page, "Cofnij porównanie")).toBeVisible();
      expect(api.requests).toHaveLength(2);
    });

    await test.step("And, as it answers every question, the modules with the orientation on them, and the questions in their own view", async () => {
      await expect(
        page.getByRole("tablist", { name: "Widok porównania" }),
      ).toBeVisible();
      await expect(getModule(page, "Ideologie")).toBeVisible();
      await page
        .getByRole("tablist", { name: "Widok porównania" })
        .getByRole("tab", { name: "Pytania", exact: true })
        .click();
      await expect(getQuestionRows(page)).toHaveText(
        RESULT_QUESTIONS.map(({ text }) => new RegExp(`^${text}`)),
      );
    });

    await test.step("When they end the comparison", async () => {
      await getButton(page, "Cofnij porównanie").click();
    });

    await test.step("Then they see the mode selector again, on the orientation mode", async () => {
      await expect(getModeTab(page, "Z orientacją")).toHaveAttribute(
        "aria-selected",
        "true",
      );
      await expect(
        page.getByRole("searchbox", { name: "Szukaj po nazwie", exact: true }),
      ).toBeVisible();
    });
  });

  test("Scenario: A user compares with an orientation below the coverage threshold", async ({
    page,
  }) => {
    await mockResultsApi(page);

    await test.step("Given an orientation that answered fewer than 80% of the questions", async () => {
      await startWithOwnResult(page, RESULT_ID);
      await openPage(page, RESULT_PATH);
      await expectResult(page);
      await page
        .getByRole("tab", { name: "Tryb porównania", exact: true })
        .click();
      await getModeTab(page, "Z orientacją").click();
      // It answers one question of two, and the picker says so.
      await expect(
        getButton(page, PARTIAL_IDENTITY_NAME).getByText(
          "Odpowiedzi na 1 z 2 pytań",
        ),
      ).toBeVisible();
    });

    await test.step("When the user picks it", async () => {
      await getButton(page, PARTIAL_IDENTITY_NAME).click();
    });

    await test.step("Then they see the question comparison and no results view", async () => {
      const bar = getAgreementBar(page);

      await expect(bar).toContainText(`Ty i ${PARTIAL_IDENTITY_NAME}`);
      await expect(
        bar.getByText("Odpowiedzi na 1 z 2 pytań", { exact: true }),
      ).toBeVisible();
      await expect(getViewTab(page, "Pytania")).toHaveAttribute(
        "aria-selected",
        "true",
      );
      await expect(getViewTab(page, "Wyniki")).toHaveCount(0);
      await expect(getQuestions(page)).toBeVisible();
      await expect(getModule(page, "Ideologie")).toHaveCount(0);
    });
  });

  test("Scenario: A user reads where they differ from an orientation, question by question", async ({
    page,
  }) => {
    const api = await mockResultsApi(page);

    await test.step("Given a user compares their result with an orientation", async () => {
      await startWithOwnResult(page, RESULT_ID);
      await openPage(page, RESULT_PATH);
      await expectResult(page);
      await page
        .getByRole("tab", { name: "Tryb porównania", exact: true })
        .click();
      await getModeTab(page, "Z orientacją").click();
      await getButton(page, "Pragmatyczny centrysta").click();
      // An orientation that answers enough of the quiz opens on the results;
      // the questions are the other view.
      const views = page.getByRole("tablist", { name: "Widok porównania" });

      if ((await views.count()) > 0) {
        await views.getByRole("tab", { name: "Pytania", exact: true }).click();
      }
      await expect(getQuestionRows(page)).toHaveCount(RESULT_QUESTIONS.length);
    });

    await test.step('When they choose "Różnice"', async () => {
      await page.getByRole("button", { name: /^Różnice/ }).click();
    });

    await test.step("Then only the question they disagree on is listed, with their own answer and the answers that orientation stands for", async () => {
      // The taker chose an answer the orientation stands for in the second
      // question, and another one in the first.
      const row = getQuestionRows(page).first();

      await expect(getQuestionRows(page)).toHaveText([
        new RegExp(`^${RESULT_QUESTIONS[0].text}`),
      ]);
      await expect(row.getByTestId("answer-words")).toHaveText(
        "Ty: Zdecydowanie za. Pragmatyczny centrysta: Częściowo przeciw, Zdecydowanie przeciw.",
      );
      await expect(
        row.getByRole("img", { name: "Niezgodność", exact: true }),
      ).toBeVisible();
    });

    await test.step("When they search for a question that is not listed", async () => {
      await page
        .getByRole("searchbox", { name: "Szukaj", exact: true })
        .fill("ZWIĄZKI");
    });

    await test.step("Then a line says there are no questions to show", async () => {
      await expect(
        page.getByRole("main").getByText("Brak pytań do pokazania."),
      ).toBeVisible();
      await expect(getQuestions(page)).toHaveCount(0);
    });

    await test.step('When they choose "Wszystkie"', async () => {
      await page.getByRole("button", { name: /^Wszystkie \d/ }).click();
    });

    await test.step("Then the question they searched for is listed, and nothing was asked of the API", async () => {
      await expect(getQuestionRows(page)).toHaveText([
        new RegExp(`^${RESULT_QUESTIONS[1].text}`),
      ]);
      expect(api.requests).toHaveLength(2);
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth,
        ),
      ).toBe(true);
    });
  });

  test("Scenario: A taker answers the last question of a quiz and reads the result in the app", async ({
    page,
  }) => {
    // The scenario waits out the stay of the loader.
    test.setTimeout(60_000);

    const api = await mockSurveyApi(
      page,
      resultSurveyFixture,
      resultSectionsFixture,
    );

    // The result of a session is calculated as soon as it is stored.
    await mockResultRead(page, (resultId) =>
      api.results.some(
        (result) => (result as { sessionId: string }).sessionId === resultId,
      )
        ? createResultResponse(resultId)
        : undefined,
    );

    await test.step("Given a user answers the last question of a quiz", async () => {
      const [firstQuestion, lastQuestion] = RESULT_QUESTIONS;

      await openPage(page, QUIZ_PATH);
      await getButton(page, "Pomiń").click();
      await answer(page, firstQuestion, "Zdecydowanie za");
      await answer(page, lastQuestion, "Częściowo za");
    });

    await test.step("And they skip demographics and the e-mail card", async () => {
      await expect(
        page.getByRole("heading", { name: "Twoja tożsamość" }),
      ).toBeVisible();
      await getButton(page, "Pomiń").click();
      await expect(
        page.getByRole("heading", { name: "Zapisz swoje wyniki!" }),
      ).toBeVisible();
      await getButton(page, "Pomiń").click();
    });

    await test.step("When the result is calculated", async () => {
      await expect.poll(() => api.results).toHaveLength(1);
    });

    await test.step("And they go on from the short card to the full result", async () => {
      await openFullResult(page);
    });

    await test.step("Then they are on the result's address in the app", async () => {
      const { sessionId } = api.results[0] as { sessionId: string };

      await expect(page).toHaveURL(`/results/${sessionId}`);
    });

    await test.step("And they see their result", async () => {
      await expectResult(page);
      await expect(page).toHaveTitle(RESULT_QUIZ_NAME);
    });

    await test.step("And its modules came from the result sections of the quiz", async () => {
      expect(
        api.sectionsRequests.some((address) =>
          address.includes(`/v1/survey/${SURVEY_ID}/result-sections`),
        ),
      ).toBe(true);
    });

    await test.step("When they go back in the browser", async () => {
      await page.goBack();
    });

    await test.step("Then the quiz starts over with a new session", async () => {
      await expect(page).toHaveURL(QUIZ_PATH);
      await expect(
        page.getByRole("group", {
          name: "Wybierz 1 najważniejszy dla Ciebie temat.",
        }),
      ).toBeVisible();
      expect(api.results).toHaveLength(1);
    });
  });

  test("Scenario: A user opens a result whose quiz sends its modules from the result sections", async ({
    page,
  }) => {
    const api = await mockResultsApi(page, {
      sections: resultSectionsWithApiOnlyModuleFixture,
    });

    await test.step("Given a calculated result of a quiz whose result sections hold a module the app has no list for", async () => {
      // The mocked API holds the result, the quiz and its sections.
    });

    await test.step("When the user opens its address", async () => {
      await openPage(page, RESULT_PATH);
    });

    await test.step("Then they see that module beside the others, drawn from the sections", async () => {
      await expectResult(page);
      await expect(getModule(page, API_ONLY_MODULE_TITLE)).toBeVisible();
      await expect(
        getModule(page, API_ONLY_MODULE_TITLE).getByText(LEADER_NAME),
      ).toBeVisible();
    });

    await test.step("And the sections of the survey were asked for in the language of the page", async () => {
      expect(api.sectionsRequests).toHaveLength(1);
      expect(api.sectionsRequests[0]).toContain(
        `/v1/survey/${SURVEY_ID}/result-sections`,
      );
      expect(api.sectionsRequests[0]).toContain("lang=pl");
    });
  });

  test("Scenario: A user opens a result of a quiz a programme paid for", async ({
    page,
  }) => {
    await test.step("Given a calculated result of a quiz with a funding tag", async () => {
      await mockResultsApi(page, {
        survey: { ...resultSurveyFixture, tags: ["world", "funding-fm"] },
      });
    });

    await test.step("When the user opens its address", async () => {
      await openPage(page, RESULT_PATH);
    });

    await test.step("Then the page ends with the marking of the programme", async () => {
      await expectResult(page);
      await expect(
        page
          .getByRole("main")
          .getByText(/w ramach Rządowego Programu Fundusz Młodzieżowy/),
      ).toBeVisible();
    });
  });

  test("Scenario: A user opens a result while the result sections of its quiz cannot be read", async ({
    page,
  }) => {
    await mockResultsApi(page, {
      sections: resultSectionsWithApiOnlyModuleFixture,
      areSectionsReachable: false,
    });

    await test.step("Given a calculated result whose result sections get no reply", async () => {
      // The request for the sections is aborted by the mock.
    });

    await test.step("When the user opens its address", async () => {
      await openPage(page, RESULT_PATH);
    });

    await test.step("Then the result is shown without the modules of the sections, and no error", async () => {
      await expect(
        page.getByTestId("results-quiz-band").getByText(RESULT_QUIZ_NAME, {
          exact: true,
        }),
      ).toBeVisible();
      await expect(getModule(page, API_ONLY_MODULE_TITLE)).toHaveCount(0);
      await expect(page.getByRole("alert")).toHaveCount(0);
    });
  });
});
