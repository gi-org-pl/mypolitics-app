import { expect, type Locator, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { expectFocusInside } from "../layout/expectFocusInside";
import { openPage } from "../layout/openPage";
import {
  COUNTS_DESCRIPTION,
  createAnswerCounts,
  RARE_ANSWER,
  RARE_PERCENT,
  RARE_QUESTION,
  RARE_QUOTE,
} from "./answer-counts.fixture";
import {
  ANSWER_COUNTS_ADDRESS,
  mockSurveyApi,
  type SurveyApiMock,
} from "./mockSurveyApi";
import { openFullResult } from "./openFullResult";
import {
  CATEGORY_IDS,
  QUESTIONS,
  QUIZ_NAME,
  SURVEY_ID,
  surveyFixture,
} from "./survey.fixture";
import {
  ARCHETYPE_NAMES,
  ARCHETYPE_QUESTIONS,
  archetypesSurveyFixture,
} from "./survey-archetypes.fixture";
import {
  AXIS_ORIENTATIONS,
  AXIS_QUESTIONS,
  axisSurveyFixture,
} from "./survey-axis.fixture";
import {
  AXIS_PUZZLE_POLES,
  AXIS_PUZZLE_QUESTIONS,
  axisPuzzleSurveyFixture,
} from "./survey-axis-puzzle.fixture";
import {
  CHECKPOINT_QUESTIONS,
  checkpointSurveyFixture,
} from "./survey-checkpoint.fixture";
import {
  COMPASS_QUESTIONS,
  compassSurveyFixture,
} from "./survey-compass.fixture";
import { singleCategorySurveyFixture } from "./survey-single-category.fixture";
import {
  UNMIGRATED_QUIZ_SLUG,
  unmigratedSurveyFixture,
} from "./survey-unmigrated.fixture";

startWithDecidedConsent();

const HOME_PATH = "/";
const QUIZ_PATH = "/surveys/qt-2025";
const UNKNOWN_QUIZ_PATH = "/surveys/nie-ma-takiego-quizu";
const UNMIGRATED_QUIZ_PATH = `/surveys/${UNMIGRATED_QUIZ_SLUG}`;
const RESULTS_PATH = "/results/";
const HERO_QUIZ = "Quiz Tożsamościowy";
const CATEGORIES_PROMPT = "Wybierz 1 najważniejszy dla Ciebie temat.";
const NOT_FOUND_HEADING = /To jest błąd 404/;
const LOAD_ERROR_HEADING = "Nie udało się wczytać quizu";
const EMAIL_HEADING = "Zapisz swoje wyniki!";
const SEND_LABEL = "Wyślij i zobacz wyniki";
const ADDRESS = "biuro@mypolitics.pl";
const LINK_NOT_SENT = "Nie udało się wysłać linku na Twój e-mail.";
const NOT_SAVED = "Nie udało się zapisać Twoich odpowiedzi.";
// Longer than the stay of the loader, 6 seconds.
const LEAVE_TIMEOUT_MS = 20_000;
const [FIRST_QUESTION, SECOND_QUESTION, THIRD_QUESTION, FOURTH_QUESTION] =
  QUESTIONS;

const getCategoryGroup = (page: Page) =>
  page.getByRole("group", { name: CATEGORIES_PROMPT });

const getButton = (page: Page, name: string) =>
  page.getByRole("main").getByRole("button", { name, exact: true });

const getAnswers = (page: Page, question: (typeof QUESTIONS)[number]) =>
  page.getByRole("group", { name: question.text });

const getProgressBar = (page: Page) =>
  page.getByRole("progressbar", { name: "Postęp quizu" });

// A question is on screen when its answers and its statement are, and no
// other statement is: one question takes the place of another by sliding, so
// for a moment the bubble of the question before is still there.
const expectQuestion = async (
  page: Page,
  question: (typeof QUESTIONS)[number],
) => {
  await expect(getAnswers(page, question)).toBeVisible();
  await expect(page.getByText(question.text, { exact: true })).toBeVisible();

  for (const other of QUESTIONS.filter(({ text }) => text !== question.text)) {
    await expect(page.getByText(other.text, { exact: true })).toHaveCount(0);
  }
};

// The pill of a question of a visible category: its name and the questions
// left in it. The number is drawn for the eye and spelled out for a screen
// reader.
const expectPill = async (page: Page, category: string, left: number) => {
  const main = page.getByRole("main");

  await expect(main.getByText(category, { exact: true })).toBeVisible();
  await expect(
    main.getByText(`Pozostałe pytania w kategorii: ${left}`),
  ).toBeAttached();
};

const answer = async (
  page: Page,
  question: (typeof QUESTIONS)[number],
  text: string,
) => {
  await expectQuestion(page, question);
  await getAnswers(page, question)
    .getByRole("button", { name: text, exact: true })
    .click();
};

const skip = async (page: Page, question: (typeof QUESTIONS)[number]) => {
  await expectQuestion(page, question);
  await getButton(page, "Pomiń").click();
};

const openQuiz = async (page: Page) => {
  await openPage(page, QUIZ_PATH);
  await expect(getCategoryGroup(page)).toBeVisible();
};

// Picks an option of a field. The list closes and hands the focus back to its
// field; a list opened before that would lose the focus and close again, so
// the pick is over only then.
const chooseOption = async (page: Page, field: string, option: string) => {
  await getButton(page, field).click();
  await page.getByRole("menuitemradio", { name: option, exact: true }).click();
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(getButton(page, field)).toBeFocused();
  await expect(getButton(page, field)).toHaveAccessibleDescription(option);
};

const expectDemographics = async (page: Page) => {
  await expect(
    page.getByRole("heading", { name: "Twoja tożsamość" }),
  ).toBeVisible();
};

// The e-mail card: the build the tests run against has the address of the
// endpoint, so the card follows demographics.
const expectEmailCard = async (page: Page) => {
  await expect(
    page.getByRole("heading", { name: EMAIL_HEADING }),
  ).toBeVisible();
};

const getEmailField = (page: Page) =>
  page.getByRole("main").getByRole("textbox", { name: "Adres e-mail" });

// Puts a text in the e-mail field, or empties it. The press on the field comes
// first, as a taker's would: it lands only once the screen takes input again
// after the content changed, and a key pressed before that would be ignored.
const typeAddress = async (page: Page, address: string) => {
  await getEmailField(page).click();
  await getEmailField(page).fill(address);
};

const getConsentBox = (page: Page) =>
  page.getByRole("main").getByRole("checkbox", { name: /^Wyrażam zgodę/ });

const takeQuiz = async (page: Page) => {
  await openQuiz(page);
  await getButton(page, "Pomiń").click();
  await answer(page, FIRST_QUESTION, "Zdecydowanie za");
  await answer(page, SECOND_QUESTION, "Ze źródeł odnawialnych");
  await answer(page, THIRD_QUESTION, "Zdecydowanie przeciw");
  await answer(page, FOURTH_QUESTION, "Częściowo przeciw");
};

const answerEveryQuestion = async (page: Page) => {
  await takeQuiz(page);
  await expectDemographics(page);
};

const chooseAllFields = async (page: Page, age: string) => {
  await chooseOption(page, "Wiek", age);
  await chooseOption(page, "Płeć", "Wolę nie podawać");
  await expect(getButton(page, "Zobacz wyniki")).toBeDisabled();
  await chooseOption(
    page,
    "Wielkość miejsca zamieszkania",
    "Miasto od 50 do 200 tys. mieszkańców",
  );
  await chooseOption(page, "Wykształcenie", "Wyższe");
  await expect(getButton(page, "Zobacz wyniki")).toBeEnabled();
};

// The lines of the loader, oldest first. A new one arrives every 1.2 seconds.
const getLoaderLines = (page: Page) =>
  page.getByRole("main").getByRole("list").getByRole("listitem");

// The loader: the pill, no bar, a first line, and the two result actions,
// which never work here. Back is off too.
const expectLoader = async (page: Page) => {
  const main = page.getByRole("main");

  await expect(main.getByText("Prawie gotowe").first()).toBeVisible();
  await expect(getProgressBar(page)).toHaveCount(0);
  await expect(getLoaderLines(page).first()).toBeVisible();
  await expect(getButton(page, "Pobierz")).toBeDisabled();
  await expect(getButton(page, "Zobacz pełne wyniki")).toBeDisabled();
  await expect(getButton(page, "Poprzednie pytanie")).toBeDisabled();
};

// The loader stays for the time of five lines, 6 seconds, however fast the
// result is. Nothing shortens that for the tests: the wait for the short card
// covers it. The card leads to the result, read inside the app at the address
// that ends with the identifier of the session. The quiz of these scenarios has no
// orientations, so nobody leads its result: the header says so.
const expectResultsPage = async (page: Page, sessionId: string) => {
  await openFullResult(page);
  await expect(page).toHaveURL(`${RESULTS_PATH}${sessionId}`);
  await expect(
    page.getByRole("heading", { level: 1, name: "Brak dopasowania" }),
  ).toBeVisible();
};

// The storages of the browser are kept per site, so they are read from a page
// of the app that does not start a session: the one kept for good, where the
// progress is, and the tab's, where an earlier version of the app kept it.
const expectNoStoredSession = async (page: Page) => {
  await openPage(page, HOME_PATH);

  expect(
    await page.evaluate(() =>
      [localStorage, sessionStorage].flatMap((storage) =>
        Object.keys(storage).filter((key) => key.includes("survey-session")),
      ),
    ),
  ).toEqual([]);
};

// Whether a text is cut: its box is narrower than the text it holds.
const isCut = (text: Locator) =>
  text.evaluate((element) => element.scrollWidth > element.clientWidth);

// Whether the page is wider than the window.
const scrollsSideways = (page: Page) =>
  page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );

// On how many lines a word of an element is drawn: one, unless it is broken.
const countLinesOf = (element: Locator, word: string) =>
  element.evaluate((node, searched) => {
    const text = [...node.querySelectorAll("*"), node]
      .flatMap((parent) => [...parent.childNodes])
      .find(
        (child) =>
          child.nodeType === Node.TEXT_NODE &&
          (child.textContent ?? "").includes(searched),
      );

    if (!text) return 0;

    const range = document.createRange();
    const start = (text.textContent ?? "").indexOf(searched);

    range.setStart(text, start);
    range.setEnd(text, start + searched.length);

    return new Set(
      [...range.getClientRects()].map(({ top }) => Math.round(top)),
    ).size;
  }, word);

const getSessionId = (result: unknown): string =>
  (result as { sessionId: string }).sessionId;

test.describe("Feature: Questionnaire", () => {
  let api: SurveyApiMock;

  // A scenario that reaches the result waits out the stay of the loader.
  test.describe.configure({ timeout: 60_000 });

  test.beforeEach(async ({ page }) => {
    api = await mockSurveyApi(page);
  });

  test("Scenario: A taker starts a quiz from the home page and reaches the result", async ({
    page,
  }) => {
    await test.step("Given a user is on the home page", async () => {
      await openPage(page, HOME_PATH);
    });

    await test.step('When they press "Rozpocznij quiz" in the hero of the identity quiz', async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: HERO_QUIZ }),
      ).toBeVisible();
      await page.getByRole("link", { name: "Rozpocznij quiz" }).click();
    });

    await test.step('Then they are on the questionnaire of that quiz and see the categories to pick, with "Idziemy dalej" off', async () => {
      await expect(page).toHaveURL(QUIZ_PATH);
      await expect(getCategoryGroup(page).getByRole("button")).toHaveText([
        "Gospodarka",
        "Ekologia",
      ]);
      await expect(getButton(page, "Idziemy dalej")).toBeDisabled();
      await expect(getButton(page, "Pomiń")).toBeEnabled();
      await expect(getProgressBar(page)).toHaveAttribute("aria-valuenow", "0");
      await expect(
        page.getByRole("heading", { level: 1, name: QUIZ_NAME, exact: true }),
      ).toBeAttached();
      await expect(
        page.getByRole("main").getByText(QUIZ_NAME, { exact: true }).last(),
      ).toBeVisible();
      // Read by the questionnaire alone: the hero starts it directly.
      expect(api.projectRequests).toHaveLength(0);
      expect(
        api.surveyRequests.map((address) => new URL(address).pathname),
      ).toEqual(["/api/v1/survey/qt-2025"]);
      for (const address of api.surveyRequests) {
        expect(address).toContain("lang=pl");
      }
    });

    await test.step("When they pick a category and continue", async () => {
      await getCategoryGroup(page)
        .getByRole("button", { name: "Ekologia" })
        .click();
      await expect(
        getCategoryGroup(page).getByRole("button", { name: "Gospodarka" }),
      ).toBeDisabled();
      await getButton(page, "Idziemy dalej").click();
    });

    await test.step("Then they see the first question, its category and the questions left in the pill", async () => {
      await expectQuestion(page, FIRST_QUESTION);
      await expectPill(page, "Gospodarka", 2);
      await expect(
        getAnswers(page, FIRST_QUESTION).getByRole("button"),
      ).toHaveText([
        "Zdecydowanie za",
        "Częściowo za",
        "Częściowo przeciw",
        "Zdecydowanie przeciw",
      ]);
      await expect(getButton(page, "Poprzednie pytanie")).toBeDisabled();
    });

    await test.step("When they answer two questions and skip the others", async () => {
      await answer(page, FIRST_QUESTION, "Częściowo za");
      await expectPill(page, "Ekologia", 1);
      await answer(page, SECOND_QUESTION, "Z atomu");
      await expectPill(page, "Gospodarka", 1);
      await skip(page, THIRD_QUESTION);
      await skip(page, FOURTH_QUESTION);
    });

    await test.step('Then they see the demographics card under "Prawie koniec!", with no progress bar', async () => {
      await expectDemographics(page);
      await expect(
        page.getByRole("main").getByText("Prawie koniec!").first(),
      ).toBeVisible();
      await expect(getProgressBar(page)).toHaveCount(0);
      await expect(getButton(page, "Zobacz wyniki")).toBeDisabled();
      expect(api.results).toHaveLength(0);
    });

    await test.step("When they skip demographics", async () => {
      await getButton(page, "Pomiń").click();
    });

    await test.step('Then they see the e-mail card under "Prawie koniec!", with a full progress bar and the button "Pomiń"', async () => {
      await expectEmailCard(page);
      await expect(
        page.getByRole("main").getByText("Prawie koniec!").first(),
      ).toBeVisible();
      await expect(getProgressBar(page)).toHaveAttribute(
        "aria-valuenow",
        "100",
      );
      await expect(getEmailField(page)).toHaveValue("");
      await expect(getEmailField(page)).not.toBeFocused();
      await expect(getConsentBox(page)).not.toBeChecked();
      await expect(getButton(page, "Pomiń")).toBeEnabled();
      await expect(getButton(page, SEND_LABEL)).toHaveCount(0);
      expect(api.results).toHaveLength(0);
    });

    await test.step("When they type a valid address", async () => {
      await typeAddress(page, ADDRESS);
    });

    await test.step('Then the button reads "Wyślij i zobacz wyniki"', async () => {
      await expect(getButton(page, SEND_LABEL)).toBeEnabled();
      await expect(getButton(page, "Pomiń")).toHaveCount(0);
    });

    await test.step("When they clear the field", async () => {
      await typeAddress(page, "");
    });

    await test.step('Then the button reads "Pomiń" again', async () => {
      await expect(getButton(page, "Pomiń")).toBeEnabled();
      await expect(getButton(page, SEND_LABEL)).toHaveCount(0);
    });

    await test.step('When they press "Pomiń"', async () => {
      await getButton(page, "Pomiń").click();
    });

    await test.step('Then they see the loader under "Prawie gotowe", with no progress bar, a first line, and "Zobacz pełne wyniki" and "Pobierz" off', async () => {
      await expectLoader(page);
      await expect(getButton(page, "Zacznij od nowa")).toBeDisabled();
    });

    await test.step("And one result is created with the picked category, the two answers and no demographics", async () => {
      await expect.poll(() => api.results).toHaveLength(1);
      expect(api.results[0]).toEqual({
        surveyId: SURVEY_ID,
        sessionId: expect.stringMatching(/^[0-9a-f-]{36}$/),
        prioritizedCategories: [CATEGORY_IDS.ecology],
        answers: [
          { questionId: "q1", answerId: "q1-a2" },
          { questionId: "q2", answerId: "q2-a2" },
        ],
      });
    });

    await test.step("When the result is calculated and the stay is over", async () => {
      // Nothing to do: the result is calculated at its second read.
    });

    await test.step("Then they land on the results address that ends with the identifier that was sent", async () => {
      await expectResultsPage(page, getSessionId(api.results[0]));
      expect(api.results).toHaveLength(1);
      expect(api.repeatedResults).toHaveLength(0);
      expect(api.linkRequests).toHaveLength(0);
    });

    await test.step("And the result came revealed, as the end of the quiz", async () => {
      // How the view came, as the app tells the stylesheet; the browser
      // animates it where it has view transitions.
      await expect(page.locator("html")).toHaveAttribute(
        "data-page-transition",
        "reveal",
      );
    });

    await test.step("And the result screen asked for the quiz the result names", async () => {
      // After the read of the questionnaire.
      expect(api.surveyRequests).toHaveLength(2);
      expect(api.surveyRequests[1]).toContain(`/v1/survey/${SURVEY_ID}`);
    });

    await test.step("And nothing of the session is left in the storage of the browser", async () => {
      await expectNoStoredSession(page);
    });
  });

  test("Scenario: A taker gives demographics", async ({ page }) => {
    await test.step("Given a user opened the quiz, skipped the categories and answered every question", async () => {
      await answerEveryQuestion(page);
    });

    await test.step('Then "Zobacz wyniki" is off', async () => {
      await expect(getButton(page, "Zobacz wyniki")).toBeDisabled();
    });

    await test.step("When they pick all four fields, with an age range of 18 or more", async () => {
      await chooseAllFields(page, "30-39 lat");
    });

    await test.step('And they press "Zobacz wyniki"', async () => {
      await getButton(page, "Zobacz wyniki").click();
    });

    await test.step("Then they see the e-mail card", async () => {
      await expectEmailCard(page);
      await expect(getButton(page, "Pomiń")).toBeEnabled();
      expect(api.results).toHaveLength(0);
    });

    await test.step('When they type a valid address and press "Wyślij i zobacz wyniki"', async () => {
      await typeAddress(page, ADDRESS);
      await expect(getButton(page, SEND_LABEL)).toBeEnabled();
      // The card only collects: nothing was asked of the endpoint while it
      // was on screen.
      expect(api.linkRequests).toHaveLength(0);
      await getButton(page, SEND_LABEL).click();
    });

    await test.step('Then they see the loader under "Prawie gotowe", with no progress bar, a first line, and "Zobacz pełne wyniki" and "Pobierz" off', async () => {
      await expectLoader(page);
    });

    await test.step("And the result is created with the four values, the age as the code of its range, and without the address", async () => {
      await expect.poll(() => api.results).toHaveLength(1);
      expect(api.results[0]).toEqual({
        surveyId: SURVEY_ID,
        sessionId: expect.stringMatching(/^[0-9a-f-]{36}$/),
        prioritizedCategories: [],
        demographics: {
          gender: "prefer_not_to_share",
          age: 104,
          residenceAreaSize: "city_below_200k",
          education: "higher",
        },
        answers: [
          { questionId: "q1", answerId: "q1-a1" },
          { questionId: "q2", answerId: "q2-a3" },
          { questionId: "q3", answerId: "q3-a4" },
          { questionId: "q4", answerId: "q4-a3" },
        ],
      });
      expect(JSON.stringify(api.results[0])).not.toContain("biuro");
    });

    await test.step("When the result is calculated and the stay is over", async () => {
      // Nothing to do: the result is calculated at its second read.
    });

    await test.step("Then they land on the results address that ends with the identifier that was sent", async () => {
      await expectResultsPage(page, getSessionId(api.results[0]));
      await expect(page).not.toHaveURL(/biuro/);
      expect(api.results).toHaveLength(1);
    });

    await test.step("And nothing of the session is left in the storage of the browser", async () => {
      await expectNoStoredSession(page);
    });
  });

  test("Scenario: A taker under 18 is not asked for an address", async ({
    page,
  }) => {
    await test.step("Given a user opened the quiz, skipped the categories and answered every question", async () => {
      await answerEveryQuestion(page);
    });

    await test.step("When they pick all four fields, with an age range under 18", async () => {
      await chooseAllFields(page, "16-17 lat");
    });

    await test.step('And they press "Zobacz wyniki"', async () => {
      await getButton(page, "Zobacz wyniki").click();
    });

    await test.step("Then they do not see the e-mail card", async () => {
      await expect.poll(() => api.results).toHaveLength(1);
      await expect(
        page.getByRole("heading", { name: EMAIL_HEADING }),
      ).toHaveCount(0);
    });

    await test.step('And they see the loader under "Prawie gotowe", with no progress bar, a first line, and "Zobacz pełne wyniki" and "Pobierz" off', async () => {
      await expectLoader(page);
    });

    await test.step("And the result is created with the four values", async () => {
      expect(api.results[0]).toMatchObject({
        surveyId: SURVEY_ID,
        demographics: {
          gender: "prefer_not_to_share",
          age: 102,
          residenceAreaSize: "city_below_200k",
          education: "higher",
        },
      });
    });

    await test.step("When the result is calculated and the stay is over", async () => {
      // Nothing to do: the result is calculated at its second read.
    });

    await test.step("Then they land on the results address that ends with the identifier that was sent", async () => {
      await expectResultsPage(page, getSessionId(api.results[0]));
      expect(api.results).toHaveLength(1);
      expect(api.linkRequests).toHaveLength(0);
    });

    await test.step("And nothing of the session is left in the storage of the browser", async () => {
      await expectNoStoredSession(page);
    });
  });

  test("Scenario: The demographics are asked once", async ({ page }) => {
    await test.step("Given a user gave the demographics at the end of a quiz, with an age range under 18", async () => {
      await answerEveryQuestion(page);
      await chooseAllFields(page, "16-17 lat");
      await getButton(page, "Zobacz wyniki").click();
      await expect.poll(() => api.results).toHaveLength(1);
      await expectResultsPage(page, getSessionId(api.results[0]));
    });

    await test.step("When they answer every question of a quiz again", async () => {
      await takeQuiz(page);
    });

    await test.step("Then the answers are sent with the same demographics, and the questions about them do not come", async () => {
      await expectLoader(page);
      await expect(
        page.getByRole("heading", { name: "Twoja tożsamość" }),
      ).toHaveCount(0);
      await expect.poll(() => api.results).toHaveLength(2);
      expect(api.results[1]).toMatchObject({
        demographics: {
          gender: "prefer_not_to_share",
          age: 102,
          residenceAreaSize: "city_below_200k",
          education: "higher",
        },
      });
      expect(getSessionId(api.results[1])).not.toBe(
        getSessionId(api.results[0]),
      );
    });
  });

  test("Scenario: The link is requested after the result exists", async ({
    page,
  }) => {
    await test.step("Given a user answered every question, skipped demographics and typed an address with the consent ticked", async () => {
      await answerEveryQuestion(page);
      await getButton(page, "Pomiń").click();
      await expectEmailCard(page);
      await typeAddress(page, ADDRESS);
      await getConsentBox(page).click();
      await expect(getConsentBox(page)).toBeChecked();
      expect(api.calls).toEqual([]);
    });

    await test.step('When they press "Wyślij i zobacz wyniki"', async () => {
      await getButton(page, SEND_LABEL).click();
    });

    await test.step("Then the result is created, without the address", async () => {
      await expect.poll(() => api.results).toHaveLength(1);
      expect(JSON.stringify(api.results[0])).not.toContain("biuro");
      expect(api.results[0]).not.toHaveProperty("demographics");
    });

    await test.step('And after it one request reaches the link endpoint, with the address, the consent, the consent wording, the language "pl" and the identifier of that result, and no answer', async () => {
      await expect.poll(() => api.linkRequests).toHaveLength(1);
      expect(api.calls).toEqual(["result", "link"]);
      expect(api.linkRequests[0]).toEqual({
        email: ADDRESS,
        resultId: getSessionId(api.results[0]),
        marketingConsent: true,
        consentWording: "marketing-v1",
        language: "pl",
      });
    });

    await test.step("And they land on the results address", async () => {
      await expectResultsPage(page, getSessionId(api.results[0]));
      await expect(page).not.toHaveURL(/biuro/);
      expect(api.calls).toEqual(["result", "link"]);
    });
  });

  test("Scenario: The link could not be sent", async ({ page }) => {
    await test.step('Given the link endpoint answers "unavailable"', async () => {
      api.setLinkAvailable(false);
    });

    await test.step("And a user answered every question, skipped demographics and typed an address", async () => {
      await answerEveryQuestion(page);
      await getButton(page, "Pomiń").click();
      await expectEmailCard(page);
      await typeAddress(page, ADDRESS);
    });

    await test.step('When they press "Wyślij i zobacz wyniki"', async () => {
      await getButton(page, SEND_LABEL).click();
    });

    await test.step("Then the result is created and the link is requested once", async () => {
      await expect.poll(() => api.linkRequests).toHaveLength(1);
      expect(api.calls).toEqual(["result", "link"]);
      expect(api.linkRequests[0]).toEqual({
        email: ADDRESS,
        resultId: getSessionId(api.results[0]),
        marketingConsent: false,
        language: "pl",
      });
    });

    await test.step('And they see "Nie udało się wysłać linku na Twój e-mail." and stay on the page', async () => {
      await expect(page.getByRole("main").getByRole("alert")).toContainText(
        LINK_NOT_SENT,
        { timeout: LEAVE_TIMEOUT_MS },
      );
      await expect(getButton(page, "Zobacz wyniki")).toBeFocused();
      await expect(getButton(page, "Zacznij od nowa")).toBeDisabled();
      await expect(getButton(page, "Pobierz")).toBeDisabled();
      await expect(page).toHaveURL(QUIZ_PATH);
      expect(api.calls).toEqual(["result", "link"]);
    });

    await test.step('When they press "Zobacz wyniki"', async () => {
      await getButton(page, "Zobacz wyniki").click();
    });

    await test.step("Then they land on the results address", async () => {
      await expectResultsPage(page, getSessionId(api.results[0]));
      expect(api.calls).toEqual(["result", "link"]);
    });
  });

  test("Scenario: A refresh during the wait", async ({ page }) => {
    // The run before the refresh is left to show this many lines, so that a
    // run that starts over is told from one that carried on.
    const linesBeforeRefresh = 4;
    let firstLine = "";

    await test.step("Given a user reached the loader and the result is stored but not calculated", async () => {
      api.setResultCalculated(false);
      await answerEveryQuestion(page);
      await getButton(page, "Pomiń").click();
      await expectEmailCard(page);
      await getButton(page, "Pomiń").click();
      await expectLoader(page);
      await expect.poll(() => api.results).toHaveLength(1);
      await expect
        .poll(() => getLoaderLines(page).count(), { timeout: LEAVE_TIMEOUT_MS })
        .toBeGreaterThanOrEqual(linesBeforeRefresh);
      firstLine = await getLoaderLines(page).first().innerText();
    });

    await test.step("When they reload the page", async () => {
      await page.reload();
    });

    await test.step("Then they see the loader again, from its first line", async () => {
      await expectLoader(page);
      expect(await getLoaderLines(page).count()).toBeLessThan(
        linesBeforeRefresh,
      );
      await expect(getLoaderLines(page).first()).toHaveText(firstLine);
      await expect(page).toHaveURL(QUIZ_PATH);
    });

    await test.step('And the same result is sent again and answered "already exists"', async () => {
      await expect.poll(() => api.repeatedResults).toHaveLength(1);
      expect(api.repeatedResults[0]).toEqual(api.results[0]);
      expect(api.results).toHaveLength(1);
    });

    await test.step("When the result is calculated and the stay is over", async () => {
      api.setResultCalculated(true);
    });

    await test.step("Then they land on the same results address", async () => {
      await expectResultsPage(page, getSessionId(api.results[0]));
      expect(api.results).toHaveLength(1);
    });
  });

  test("Scenario: The answers cannot be saved", async ({ page }) => {
    await test.step("Given the API refuses the result", async () => {
      api.setResultRefused(true);
    });

    await test.step("When a user reaches the loader", async () => {
      await answerEveryQuestion(page);
      await getButton(page, "Pomiń").click();
      await expectEmailCard(page);
      await getButton(page, "Pomiń").click();
    });

    await test.step('Then they see "Nie udało się zapisać Twoich odpowiedzi." with "Spróbuj ponownie", and reset is on', async () => {
      await expect(page.getByRole("main").getByRole("alert")).toContainText(
        NOT_SAVED,
      );
      await expect(getButton(page, "Spróbuj ponownie")).toBeFocused();
      await expect(getButton(page, "Zacznij od nowa")).toBeEnabled();
      await expect(getButton(page, "Poprzednie pytanie")).toBeDisabled();
      await expect(getLoaderLines(page)).toHaveCount(0);
      // A refused hand-in is not sent again by itself.
      expect(api.calls).toEqual(["result"]);
      expect(api.results).toHaveLength(0);
    });

    await test.step('When the API accepts the result and they press "Spróbuj ponownie"', async () => {
      api.setResultRefused(false);
      await getButton(page, "Spróbuj ponownie").click();
    });

    await test.step("Then they land on the results address", async () => {
      await expect.poll(() => api.results).toHaveLength(1);
      await expectResultsPage(page, getSessionId(api.results[0]));
      expect(api.calls).toEqual(["result", "result"]);
    });
  });

  test("Scenario: Going back keeps what was typed", async ({ page }) => {
    await test.step("Given a user is on the e-mail card with an address typed and the consent ticked", async () => {
      await answerEveryQuestion(page);
      await getButton(page, "Pomiń").click();
      await expectEmailCard(page);
      await typeAddress(page, ADDRESS);
      await getConsentBox(page).click();
      await expect(getConsentBox(page)).toBeChecked();
      await expect(getButton(page, SEND_LABEL)).toBeEnabled();
    });

    await test.step("When they press back", async () => {
      await getButton(page, "Wróć").click();
    });

    await test.step("Then they see the demographics card", async () => {
      await expectDemographics(page);
      await expect(
        page.getByRole("heading", { name: EMAIL_HEADING }),
      ).toHaveCount(0);
      await expect(getProgressBar(page)).toHaveCount(0);
    });

    await test.step("When they go forward again", async () => {
      await getButton(page, "Pomiń").click();
    });

    await test.step("Then the field holds the same address and the box is ticked", async () => {
      await expectEmailCard(page);
      await expect(getEmailField(page)).toHaveValue(ADDRESS);
      await expect(getConsentBox(page)).toBeChecked();
      await expect(getButton(page, SEND_LABEL)).toBeEnabled();
      await expect(page).toHaveURL(QUIZ_PATH);
      expect(api.results).toHaveLength(0);
      expect(api.linkRequests).toHaveLength(0);
    });
  });

  test("Scenario: A refresh keeps the place", async ({ page }) => {
    await test.step("Given a user answered two questions", async () => {
      await openQuiz(page);
      await getButton(page, "Pomiń").click();
      await answer(page, FIRST_QUESTION, "Częściowo za");
      await answer(page, SECOND_QUESTION, "Z węgla");
      await expectQuestion(page, THIRD_QUESTION);
      await expectPill(page, "Gospodarka", 1);
    });

    await test.step("When they reload the page", async () => {
      await page.reload();
    });

    await test.step("Then they see the third question again, with the same number in the pill", async () => {
      await expectQuestion(page, THIRD_QUESTION);
      await expectPill(page, "Gospodarka", 1);
      await expect(getCategoryGroup(page)).toHaveCount(0);
      await expect(getButton(page, "Poprzednie pytanie")).toBeEnabled();
      await expect(page).toHaveURL(QUIZ_PATH);
    });
  });

  test("Scenario: A taker steps back and starts over", async ({ page }) => {
    await test.step("Given a user answered one question", async () => {
      await openQuiz(page);
      await getButton(page, "Pomiń").click();
      await answer(page, FIRST_QUESTION, "Częściowo za");
      await expectQuestion(page, SECOND_QUESTION);
    });

    await test.step("When they press back", async () => {
      await getButton(page, "Poprzednie pytanie").click();
    });

    await test.step("Then they see the first question again and back is off", async () => {
      await expectQuestion(page, FIRST_QUESTION);
      await expect(getButton(page, "Poprzednie pytanie")).toBeDisabled();
      await expect(getButton(page, "Zacznij od nowa")).toBeDisabled();
    });

    await test.step("When they answer it, press reset and confirm", async () => {
      await answer(page, FIRST_QUESTION, "Zdecydowanie przeciw");
      await expectQuestion(page, SECOND_QUESTION);
      await getButton(page, "Zacznij od nowa").click();
      await page
        .getByRole("dialog", { name: "Rozpocząć od nowa?" })
        .getByRole("button", { name: "Resetuj quiz" })
        .click();
    });

    await test.step("Then they see the categories to pick again, none picked", async () => {
      await expect(getCategoryGroup(page)).toBeVisible();

      for (const category of await getCategoryGroup(page)
        .getByRole("button")
        .all()) {
        await expect(category).toHaveAttribute("aria-pressed", "false");
      }

      await expect(getButton(page, "Idziemy dalej")).toBeDisabled();
      expect(api.results).toHaveLength(0);
    });
  });

  test("Scenario: A quiz that cannot be read", async ({ page }) => {
    await test.step("Given the API does not answer", async () => {
      api.setReachable(false);
    });

    await test.step("When a user opens the quiz", async () => {
      await openPage(page, QUIZ_PATH);
    });

    await test.step('Then they see "Nie udało się wczytać quizu"', async () => {
      await expect(
        page.getByRole("heading", { name: LOAD_ERROR_HEADING }),
      ).toBeVisible();
      await expect(
        page.getByText("Sprawdź połączenie z internetem i spróbuj ponownie."),
      ).toBeVisible();
      await expect(getCategoryGroup(page)).toHaveCount(0);
    });

    await test.step('When the API answers again and they press "Spróbuj ponownie"', async () => {
      api.setReachable(true);
      await getButton(page, "Spróbuj ponownie").click();
    });

    await test.step("Then they see the quiz", async () => {
      await expect(getCategoryGroup(page)).toBeVisible();
      await expect(
        page.getByRole("heading", { name: LOAD_ERROR_HEADING }),
      ).toHaveCount(0);
    });
  });

  test("Scenario: A quiz with one visible category has no category select", async ({
    page,
  }) => {
    await test.step("Given the quiz has one visible category", async () => {
      // Routes registered later are asked first: this quiz is sent in place
      // of the one the mock has, and everything else is left to the mock.
      await page.route("**/v1/survey/**", (route) =>
        route.request().method() === "GET"
          ? route.fulfill({
              json: singleCategorySurveyFixture,
              headers: { "access-control-allow-origin": "*" },
            })
          : route.fallback(),
      );
    });

    await test.step("When a user opens the quiz", async () => {
      await openPage(page, QUIZ_PATH);
    });

    await test.step("Then they are on the first question, with nothing to pick, to step back to or to reset", async () => {
      await expectQuestion(page, FIRST_QUESTION);
      await expect(page.getByRole("group", { name: /^Wybierz / })).toHaveCount(
        0,
      );
      await expectPill(page, "Gospodarka", 2);
      await expect(getProgressBar(page)).toHaveAttribute("aria-valuenow", "0");
      await expect(getButton(page, "Poprzednie pytanie")).toBeDisabled();
      await expect(getButton(page, "Zacznij od nowa")).toBeDisabled();
    });

    await test.step("When they answer the first question and press back", async () => {
      await answer(page, FIRST_QUESTION, "Częściowo za");
      await expectQuestion(page, SECOND_QUESTION);
      await getButton(page, "Poprzednie pytanie").click();
    });

    await test.step("Then they are on the first question again, and back is off", async () => {
      await expectQuestion(page, FIRST_QUESTION);
      await expect(getButton(page, "Poprzednie pytanie")).toBeDisabled();
      await expect(page.getByRole("group", { name: /^Wybierz / })).toHaveCount(
        0,
      );
    });
  });

  test("Scenario: A quiz the app does not have", async ({ page }) => {
    await test.step("When a user opens the address of an unknown quiz", async () => {
      await openPage(page, UNKNOWN_QUIZ_PATH);
    });

    await test.step("Then the API is asked for a quiz of the community at that address, and they see the not-found page inside the shell", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: NOT_FOUND_HEADING }),
      ).toBeVisible();
      await expect(page.getByRole("banner")).toBeVisible();
      await expect(page.getByRole("contentinfo")).toBeVisible();
      await expect(page).toHaveURL(UNKNOWN_QUIZ_PATH);
      expect(api.projectRequests).toHaveLength(0);
      expect(
        api.surveyRequests.map((address) => new URL(address).pathname),
      ).toContainEqual(
        expect.stringMatching(/\/v1\/survey\/nie-ma-takiego-quizu$/),
      );
    });
  });

  test("Scenario: A quiz that is read but has no result modules is not available", async ({
    page,
  }) => {
    // The app keeps no list for the quiz, and its result sections are empty:
    // it is not migrated.
    const notMigrated = await mockSurveyApi(page, unmigratedSurveyFixture, []);

    await test.step("When a user opens the address of that quiz", async () => {
      await openPage(page, UNMIGRATED_QUIZ_PATH);
    });

    await test.step("Then they see the not-found page inside the shell, and no question", async () => {
      await expect(
        page.getByRole("heading", { level: 1, name: NOT_FOUND_HEADING }),
      ).toBeVisible();
      await expect(page.getByRole("banner")).toBeVisible();
      await expect(page).toHaveURL(UNMIGRATED_QUIZ_PATH);
      await expect(page.getByRole("group", { name: /^Wybierz / })).toHaveCount(
        0,
      );
      expect(notMigrated.surveyRequests).toHaveLength(1);
      expect(notMigrated.sectionsRequests).toHaveLength(1);
    });
  });

  test("Scenario: A taker points at the answers and presses them quickly", async ({
    page,
  }) => {
    const categories = getCategoryGroup(page);
    const economy = () =>
      categories.getByRole("button", { name: "Gospodarka", exact: true });
    const ecology = () =>
      categories.getByRole("button", { name: "Ekologia", exact: true });
    const cursorOf = (locator: Locator) =>
      locator.evaluate((element) => getComputedStyle(element).cursor);

    await test.step("Given a user opened the quiz", async () => {
      await openQuiz(page);
    });

    await test.step("Then every category shows the pointer cursor", async () => {
      expect(await cursorOf(economy())).toBe("pointer");
      expect(await cursorOf(ecology())).toBe("pointer");
    });

    await test.step("When they choose a category", async () => {
      await economy().click();
    });

    await test.step("Then the category they did not choose is disabled, with the default cursor", async () => {
      await expect(economy()).toHaveAttribute("aria-pressed", "true");
      await expect(ecology()).toBeDisabled();
      expect(await cursorOf(ecology())).toBe("default");
    });

    await test.step("When they go on to the first question and press an answer three times in a row", async () => {
      await getButton(page, "Idziemy dalej").click();
      await expectQuestion(page, FIRST_QUESTION);

      const box = await getAnswers(page, FIRST_QUESTION)
        .getByRole("button", { name: "Częściowo za", exact: true })
        .boundingBox();

      if (!box) throw new Error("The answer is not on screen");

      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2, {
        clickCount: 3,
        delay: 20,
      });
    });

    await test.step("Then none of the text on the page is selected", async () => {
      expect(await page.evaluate(() => getSelection()?.toString() ?? "")).toBe(
        "",
      );
    });
  });

  test("Scenario: A taker answers with the number keys", async ({ page }) => {
    await test.step("Given a user opened the quiz and skipped the categories", async () => {
      await openQuiz(page);
      await getButton(page, "Pomiń").click();
      await expectQuestion(page, FIRST_QUESTION);
    });

    await test.step("When they hold Ctrl", async () => {
      await page.keyboard.down("Control");
    });

    await test.step("Then every answer shows its number", async () => {
      await expect(
        getAnswers(page, FIRST_QUESTION).getByText(/^[1-4]$/),
      ).toHaveText(["1", "2", "3", "4"]);
    });

    await test.step("When they let go of Ctrl and press 2", async () => {
      await page.keyboard.up("Control");
      await expect(
        getAnswers(page, FIRST_QUESTION).getByText(/^[1-4]$/),
      ).toHaveCount(0);
      // A key, like a press, does nothing while the question is still
      // sliding in and the screen is locked.
      await expect(page.locator("[data-locked]")).toHaveAttribute(
        "data-locked",
        "false",
      );
      await page.keyboard.press("2");
    });

    await test.step("Then the second answer is chosen and the next question follows", async () => {
      await expectQuestion(page, SECOND_QUESTION);
    });

    await test.step('When they open "Zacznij od nowa" and press 1 in its dialog', async () => {
      await expect(page.locator("[data-locked]")).toHaveAttribute(
        "data-locked",
        "false",
      );
      await getButton(page, "Zacznij od nowa").click();
      await expect(
        page.getByRole("dialog", { name: "Rozpocząć od nowa?" }),
      ).toBeVisible();
      await page.keyboard.press("1");
    });

    await test.step("Then no answer behind the dialog is chosen", async () => {
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expectQuestion(page, SECOND_QUESTION);
    });
  });

  test("Scenario: A taker moves through the quiz with the arrows, Space and Backspace", async ({
    page,
  }) => {
    const explanation = page
      .getByRole("main")
      .getByRole("button", { name: "Stawka zależna od zamożności to..." });
    const waitForUnlock = () =>
      expect(page.locator("[data-locked]")).toHaveAttribute(
        "data-locked",
        "false",
      );

    await test.step("Given a user opened the quiz and skipped the categories", async () => {
      await openQuiz(page);
      await getButton(page, "Pomiń").click();
      await expectQuestion(page, FIRST_QUESTION);
      await waitForUnlock();
    });

    await test.step("When they hold Ctrl", async () => {
      await page.keyboard.down("Control");
    });

    await test.step("Then back, skip, the explanation and reset show their keys", async () => {
      for (const control of [
        getButton(page, "Poprzednie pytanie"),
        getButton(page, "Pomiń"),
        getButton(page, "Zacznij od nowa"),
      ]) {
        await expect(
          control.getByTestId("survey-answer-shortcut"),
        ).toBeVisible();
      }
      await expect(
        page.getByTestId("survey-shortcut-below").filter({ hasText: "Spacja" }),
      ).toBeVisible();
      await page.keyboard.up("Control");
      await expect(page.getByTestId("survey-answer-shortcut")).toHaveCount(0);
    });

    await test.step("When they press Space", async () => {
      await page.keyboard.press("Space");
    });

    await test.step("Then the explanation opens, and the page does not scroll", async () => {
      await expect(explanation).toHaveAttribute("aria-expanded", "true");
      expect(await page.evaluate(() => window.scrollY)).toBe(0);
    });

    await test.step("When they press Space again", async () => {
      await page.keyboard.press("Space");
    });

    await test.step("Then the explanation closes", async () => {
      await expect(explanation).toHaveAttribute("aria-expanded", "false");
    });

    await test.step("When they press the right arrow", async () => {
      await page.keyboard.press("ArrowRight");
    });

    await test.step("Then the question is skipped", async () => {
      await expectQuestion(page, SECOND_QUESTION);
    });

    await test.step("When they press the left arrow", async () => {
      await waitForUnlock();
      await page.keyboard.press("ArrowLeft");
    });

    await test.step("Then the first question is back", async () => {
      await expectQuestion(page, FIRST_QUESTION);
    });

    await test.step("Then Backspace does nothing while there is nothing to start again", async () => {
      await waitForUnlock();
      await expect(getButton(page, "Zacznij od nowa")).toBeDisabled();
      await page.keyboard.press("Backspace");
      await expect(page.getByRole("dialog")).toHaveCount(0);
    });

    await test.step("When they skip the question again and press Backspace", async () => {
      await page.keyboard.press("ArrowRight");
      await expectQuestion(page, SECOND_QUESTION);
      await waitForUnlock();
      await page.keyboard.press("Backspace");
    });

    await test.step("Then the quiz asks before starting again, and the arrows do nothing behind the dialog", async () => {
      const dialog = page.getByRole("dialog", { name: "Rozpocząć od nowa?" });

      await expectFocusInside(dialog);
      await page.keyboard.press("ArrowLeft");
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expectQuestion(page, SECOND_QUESTION);
    });
  });

  test("Scenario: A taker on a 360 px phone reads the category of the question", async ({
    page,
  }) => {
    await test.step("Given a user on a 360 px wide screen opened the quiz and skipped the categories", async () => {
      await page.setViewportSize({ width: 360, height: 740 });
      await openQuiz(page);
      await getButton(page, "Pomiń").click();
    });

    await test.step("Then the category in the pill is written in full", async () => {
      await expectQuestion(page, FIRST_QUESTION);
      await expectPill(page, "Gospodarka", 2);
      expect(
        await isCut(
          page.getByRole("main").getByText("Gospodarka", { exact: true }),
        ),
      ).toBe(false);
      expect(await scrollsSideways(page)).toBe(false);
    });
  });

  test("Scenario: A taker on a 320 px screen reads the demographics step", async ({
    page,
  }) => {
    await test.step("Given a user on a 320 px wide screen opened the quiz and answered every question", async () => {
      await page.setViewportSize({ width: 320, height: 740 });
      await answerEveryQuestion(page);
    });

    await test.step("Then no word of the heading is broken, the field names are whole and the page does not scroll sideways", async () => {
      const heading = page.getByRole("heading", { name: "Twoja tożsamość" });

      expect(await countLinesOf(heading, "tożsamość")).toBe(1);
      expect(
        await isCut(
          getButton(page, "Wielkość miejsca zamieszkania").getByText(
            "Wielkość miejsca zamieszkania",
          ),
        ),
      ).toBe(false);
      expect(await scrollsSideways(page)).toBe(false);
    });
  });
});

// The Checkpoints phase. Each card is reached with a quiz that can fire it:
// a card task adds its scenarios in a `test.describe` of its own below, with
// its own fixture handed to `mockSurveyApi`.

const getCheckpoint = (page: Page) =>
  page.getByRole("main").getByRole("region", { name: "Checkpoint" });

// Answers the questions of a quiz from the first one up to the given count,
// each with the same answer.
const answerQuestions = async (
  page: Page,
  questions: (typeof QUESTIONS)[number][],
  count: number,
  text: string,
) => {
  for (const question of questions.slice(0, count)) {
    await answer(page, question, text);
  }
};

test.describe("Feature: Questionnaire checkpoints - halfway through", () => {
  // The midpoint of nine questions: the boundary after the fifth.
  const midpoint = 5;
  const sixthQuestion = CHECKPOINT_QUESTIONS[midpoint];

  // One category, so the quiz opens on its first question.
  const openCheckpointQuiz = async (page: Page) => {
    await openPage(page, QUIZ_PATH);
    await expectQuestion(page, CHECKPOINT_QUESTIONS[0]);
  };

  test.beforeEach(async ({ page }) => {
    await mockSurveyApi(page, checkpointSurveyFixture);
  });

  test("Scenario: A checkpoint appears and is dismissed", async ({ page }) => {
    await test.step("Given a user opened the nine-question quiz", async () => {
      await openCheckpointQuiz(page);
      await expect(getCategoryGroup(page)).toHaveCount(0);
      await expect(getCheckpoint(page)).toHaveCount(0);
    });

    await test.step("When they answer the first five questions", async () => {
      await answerQuestions(
        page,
        CHECKPOINT_QUESTIONS,
        midpoint,
        "Częściowo za",
      );
    });

    await test.step('Then a region named "Checkpoint" is shown in place of the question', async () => {
      await expect(getCheckpoint(page)).toBeVisible();
      await expect(getAnswers(page, sixthQuestion)).toHaveCount(0);
      await expect(
        page.getByText(sixthQuestion.text, { exact: true }),
      ).toHaveCount(0);
      await expect(getButton(page, "Pomiń")).toHaveCount(0);
    });

    await test.step("And back is off and reset is on", async () => {
      await expect(getButton(page, "Poprzednie pytanie")).toBeDisabled();
      await expect(getButton(page, "Zacznij od nowa")).toBeEnabled();
    });

    await test.step('And the card reads "55%" and says how many minutes the rest will take', async () => {
      await expect(
        getCheckpoint(page).getByText("55%", { exact: true }),
      ).toBeVisible();
      // The minutes depend on how fast the questions were answered.
      await expect(getCheckpoint(page).getByRole("paragraph")).toHaveText(
        /ok\. \d+ min\./,
      );
    });

    await test.step('When they press "Dalej"', async () => {
      await getButton(page, "Dalej").click();
    });

    await test.step("Then they see the sixth question", async () => {
      await expectQuestion(page, sixthQuestion);
      await expect(getCheckpoint(page)).toHaveCount(0);
      await expect(getButton(page, "Poprzednie pytanie")).toBeEnabled();
    });
  });

  test("Scenario: A taker goes on past a checkpoint with the right arrow", async ({
    page,
  }) => {
    await test.step("Given a user answered the first five questions and sees the checkpoint", async () => {
      await openCheckpointQuiz(page);
      await answerQuestions(
        page,
        CHECKPOINT_QUESTIONS,
        midpoint,
        "Częściowo za",
      );
      await expect(getCheckpoint(page)).toBeVisible();
      await expect(page.locator("[data-locked]")).toHaveAttribute(
        "data-locked",
        "false",
      );
    });

    await test.step('Then "Dalej" names the right arrow as its key', async () => {
      await expect(getButton(page, "Dalej")).toHaveAttribute(
        "aria-keyshortcuts",
        "ArrowRight",
      );
    });

    await test.step("When they press the right arrow", async () => {
      await page.keyboard.press("ArrowRight");
    });

    await test.step("Then they see the sixth question", async () => {
      await expectQuestion(page, sixthQuestion);
      await expect(getCheckpoint(page)).toHaveCount(0);
    });
  });

  test("Scenario: The options of the quiz turn checkpoints off and on again", async ({
    page,
  }) => {
    const toggleCheckpoints = async (areOn: boolean) => {
      await getButton(page, "Opcje").click();

      const dialog = page.getByRole("dialog", { name: "Opcje quizu" });
      const option = dialog.getByRole("switch", {
        name: "Checkpointy między pytaniami",
      });

      await expect(option).toBeChecked({ checked: !areOn });
      await option.click();
      await expect(option).toBeChecked({ checked: areOn });
      await page.keyboard.press("Escape");
      await expect(dialog).toHaveCount(0);
      await expect(getButton(page, "Opcje")).toBeFocused();
    };

    await test.step("Given a user opened the nine-question quiz, which says it is saved", async () => {
      await openCheckpointQuiz(page);
      await expect(
        page.getByText("Zapisano lokalnie", { exact: true }),
      ).toBeVisible();
    });

    await test.step("Then the options button stands just left of the reset button, the same size", async () => {
      const options = await getButton(page, "Opcje").boundingBox();
      const reset = await getButton(page, "Zacznij od nowa").boundingBox();

      expect(options).not.toBeNull();
      expect(reset).not.toBeNull();
      expect(options?.width).toBe(reset?.width);
      expect(options?.height).toBe(reset?.height);
      expect(options?.y).toBe(reset?.y);
      const gap = (reset?.x ?? 0) - ((options?.x ?? 0) + (options?.width ?? 0));
      expect(gap).toBeGreaterThan(0);
      expect(gap).toBeLessThan(16);
    });

    await test.step("When they turn checkpoints off in the options and answer the first five questions", async () => {
      await toggleCheckpoints(false);
      await answerQuestions(
        page,
        CHECKPOINT_QUESTIONS,
        midpoint,
        "Częściowo za",
      );
    });

    await test.step("Then no checkpoint stops them and the quiz still says it is saved", async () => {
      await expectQuestion(page, sixthQuestion);
      await expect(getCheckpoint(page)).toHaveCount(0);
      await expect(
        page.getByText("Zapisano lokalnie", { exact: true }),
      ).toBeVisible();
    });

    await test.step("When they turn checkpoints on again", async () => {
      await toggleCheckpoints(true);
    });

    await test.step("Then they stay on the question", async () => {
      await expectQuestion(page, sixthQuestion);
      await expect(getCheckpoint(page)).toHaveCount(0);
    });

    await test.step("When they start over and answer the first five questions", async () => {
      await getButton(page, "Zacznij od nowa").click();
      await page
        .getByRole("dialog", { name: "Rozpocząć od nowa?" })
        .getByRole("button", { name: "Resetuj quiz" })
        .click();
      await expectQuestion(page, CHECKPOINT_QUESTIONS[0]);
      await answerQuestions(
        page,
        CHECKPOINT_QUESTIONS,
        midpoint,
        "Częściowo za",
      );
    });

    await test.step("Then the checkpoint is back", async () => {
      await expect(getCheckpoint(page)).toBeVisible();
    });
  });

  test("Scenario: Turning checkpoints off holds for the session and after a reset", async ({
    page,
  }) => {
    await test.step("Given a user opened the nine-question quiz and answered the first five questions", async () => {
      await openCheckpointQuiz(page);
      await answerQuestions(
        page,
        CHECKPOINT_QUESTIONS,
        midpoint,
        "Częściowo za",
      );
      await expect(getCheckpoint(page)).toBeVisible();
    });

    await test.step('When they press "Wyłącz checkpointy"', async () => {
      await getButton(page, "Wyłącz checkpointy").click();
    });

    await test.step("Then they see the sixth question", async () => {
      await expectQuestion(page, sixthQuestion);
      await expect(getCheckpoint(page)).toHaveCount(0);
    });

    await test.step("When they press reset and confirm", async () => {
      await getButton(page, "Zacznij od nowa").click();
      await page
        .getByRole("dialog", { name: "Rozpocząć od nowa?" })
        .getByRole("button", { name: "Resetuj quiz" })
        .click();
      await expectQuestion(page, CHECKPOINT_QUESTIONS[0]);
      await expect(getButton(page, "Poprzednie pytanie")).toBeDisabled();
    });

    await test.step("And they answer the first five questions again", async () => {
      await answerQuestions(
        page,
        CHECKPOINT_QUESTIONS,
        midpoint,
        "Częściowo przeciw",
      );
    });

    await test.step('Then they see the sixth question and no region named "Checkpoint" appears', async () => {
      await expectQuestion(page, sixthQuestion);
      await expect(getCheckpoint(page)).toHaveCount(0);
    });
  });
});

// The axis closeness card depends on the whole chain: the axes as the API
// sends them, the scores counted during the quiz, the engine, the registry of
// cards and the bar of the result screen. The quiz is a fixture of its own,
// with one axis.
test.describe("Feature: Questionnaire - a quiz with axes", () => {
  const [FIRST_ORIENTATION, SECOND_ORIENTATION] = AXIS_ORIENTATIONS;
  const FIRST_NAME = FIRST_ORIENTATION.generalName;
  const SECOND_NAME = SECOND_ORIENTATION.generalName;
  const SIXTH_QUESTION = AXIS_QUESTIONS[5];

  const getCard = (page: Page) =>
    page.getByRole("main").getByRole("region", { name: "Checkpoint" });

  test.beforeEach(async ({ page }) => {
    await mockSurveyApi(page);
    // Routes registered later are asked first: this quiz is sent in place of
    // the one the mock has, and everything else is left to the mock.
    await page.route("**/v1/survey/**", (route) =>
      route.request().method() === "GET"
        ? route.fulfill({
            json: axisSurveyFixture,
            headers: { "access-control-allow-origin": "*" },
          })
        : route.fallback(),
    );
  });

  test("Scenario: A quiz with axes tells the taker where they stand", async ({
    page,
  }) => {
    await test.step("Given a user opened the nine-question quiz with one axis", async () => {
      await openPage(page, QUIZ_PATH);
      await expect(
        page.getByRole("group", { name: AXIS_QUESTIONS[0].text }),
      ).toBeVisible();
      await expect(getCategoryGroup(page)).toHaveCount(0);
    });

    await test.step('When they answer the first five questions with "Zdecydowanie za"', async () => {
      for (const question of AXIS_QUESTIONS.slice(0, 5)) {
        await page
          .getByRole("group", { name: question.text })
          .getByRole("button", { name: "Zdecydowanie za", exact: true })
          .click();
      }
    });

    await test.step('Then a region named "Checkpoint" shows the name of the first orientation as its title', async () => {
      await expect(getCard(page)).toBeVisible();
      await expect(
        getCard(page).getByText(FIRST_NAME, { exact: true }).first(),
      ).toBeVisible();
      await expect(getCard(page).getByText(FIRST_NAME).first()).toHaveText(
        FIRST_NAME,
      );
    });

    await test.step("And a bar described in words, with no percentage on it or in its description", async () => {
      const bar = getCard(page).getByRole("img");

      await expect(bar).toHaveCount(1);
      await expect(bar).toHaveAccessibleName(
        `„${FIRST_NAME}” i „${SECOND_NAME}”: wyższy wynik po stronie „${FIRST_NAME}”`,
      );
      await expect(bar).toContainText(FIRST_NAME);
      await expect(bar).toContainText(SECOND_NAME);
      await expect(bar).not.toContainText(/[\d%]/);
      await expect(getCard(page)).not.toContainText(/[\d%]/);
    });

    await test.step("And a statement that names both orientations", async () => {
      const statement = getCard(page).getByRole("paragraph");

      await expect(statement).toContainText(`„${FIRST_NAME}”`);
      await expect(statement).toContainText(`„${SECOND_NAME}”`);
    });

    await test.step('When they press "Dalej"', async () => {
      await getButton(page, "Dalej").click();
    });

    await test.step("Then they see the sixth question", async () => {
      await expect(
        page.getByRole("group", { name: SIXTH_QUESTION.text }),
      ).toBeVisible();
      await expect(
        page.getByText(SIXTH_QUESTION.text, { exact: true }),
      ).toBeVisible();
      await expect(getCard(page)).toHaveCount(0);
    });
  });
});

test.describe("Feature: Questionnaire checkpoints - Nolan chart path", () => {
  // The path card needs ten done questions: the boundary after the tenth.
  const boundary = 10;
  const eleventhQuestion = COMPASS_QUESTIONS[boundary];

  test.beforeEach(async ({ page }) => {
    await mockSurveyApi(page, compassSurveyFixture);
  });

  test("Scenario: The compass path card appears in a quiz with a compass", async ({
    page,
  }) => {
    await test.step("Given a user opened the twenty-question compass quiz", async () => {
      await openPage(page, QUIZ_PATH);
      await expectQuestion(page, COMPASS_QUESTIONS[0]);
      await expect(getCheckpoint(page)).toHaveCount(0);
    });

    await test.step('When they answer the first question "Zdecydowanie za"', async () => {
      await answer(page, COMPASS_QUESTIONS[0], "Zdecydowanie za");
    });

    await test.step('And they answer the next nine questions "Zdecydowanie przeciw"', async () => {
      await answerQuestions(
        page,
        COMPASS_QUESTIONS.slice(1),
        boundary - 1,
        "Zdecydowanie przeciw",
      );
    });

    await test.step('Then a region named "Checkpoint" is shown in place of the question', async () => {
      await expect(getCheckpoint(page)).toBeVisible();
      await expect(getAnswers(page, eleventhQuestion)).toHaveCount(0);
      await expect(
        page.getByText(eleventhQuestion.text, { exact: true }),
      ).toHaveCount(0);
    });

    await test.step("And it holds an image whose description says the route passed through 2 of 4 quadrants", async () => {
      await expect(
        getCheckpoint(page).getByRole("img", {
          name: /trasa przeszła przez 2 z 4 ćwiartek/,
        }),
      ).toBeVisible();
      await expect(getCheckpoint(page).getByRole("img")).toHaveCount(1);
    });

    await test.step('And its text says "2 ćwiartki kompasu"', async () => {
      await expect(getCheckpoint(page).getByRole("paragraph")).toContainText(
        "2 ćwiartki kompasu",
      );
    });

    await test.step('When they press "Dalej"', async () => {
      await getButton(page, "Dalej").click();
    });

    await test.step("Then they see the eleventh question", async () => {
      await expectQuestion(page, eleventhQuestion);
      await expect(getCheckpoint(page)).toHaveCount(0);
    });
  });
});

// The stats chart card needs the answer counts of the quiz. The build the
// tests run against has the address of their source, and the mock stands in
// for it: it answers only here, where it is handed counts, so in every other
// scenario the questionnaire goes on as without a source.
test.describe("Feature: Questionnaire checkpoints - stats chart", () => {
  // The first boundary a card can stand at: after the fifth question.
  const boundary = 5;
  const sixthQuestion = CHECKPOINT_QUESTIONS[boundary];
  let api: SurveyApiMock;

  test.beforeEach(async ({ page }) => {
    api = await mockSurveyApi(page, checkpointSurveyFixture);
    api.setAnswerCounts(createAnswerCounts());
  });

  test("Scenario: The stats chart card appears after an answer on the rare side", async ({
    page,
  }) => {
    await test.step("Given the source of answer counts says 8% of takers agree with the fifth thesis", async () => {
      expect(api.countsRequests).toHaveLength(0);
    });

    await test.step("And a user opened the nine-question quiz, which asked the source for the counts of that quiz", async () => {
      const counts = page.waitForResponse((response) =>
        response.url().startsWith(ANSWER_COUNTS_ADDRESS),
      );

      await openPage(page, QUIZ_PATH);
      await expectQuestion(page, CHECKPOINT_QUESTIONS[0]);
      await counts;

      expect(api.countsRequests).toHaveLength(1);
      expect(new URL(api.countsRequests[0]).searchParams.get("surveyId")).toBe(
        SURVEY_ID,
      );
    });

    await test.step('When they answer the first four questions "Częściowo przeciw"', async () => {
      await answerQuestions(
        page,
        CHECKPOINT_QUESTIONS,
        boundary - 1,
        "Częściowo przeciw",
      );
      await expect(getCheckpoint(page)).toHaveCount(0);
    });

    await test.step('And they answer the fifth question "Zdecydowanie za"', async () => {
      await answer(page, RARE_QUESTION, RARE_ANSWER);
    });

    await test.step('Then a region named "Checkpoint" is shown in place of the question', async () => {
      await expect(getCheckpoint(page)).toBeVisible();
      await expect(getAnswers(page, sixthQuestion)).toHaveCount(0);
      await expect(
        page.getByText(sixthQuestion.text, { exact: true }),
      ).toHaveCount(0);
    });

    await test.step("And it holds a chart whose description gives the three shares, with a legend of three names", async () => {
      await expect(
        getCheckpoint(page).getByRole("img", { name: COUNTS_DESCRIPTION }),
      ).toBeVisible();
      await expect(getCheckpoint(page).getByRole("img")).toHaveCount(1);
      await expect(getCheckpoint(page).getByRole("listitem")).toHaveText([
        "Za",
        "Przeciw",
        "Brak odpowiedzi",
      ]);
    });

    await test.step('And its text says "8%" and quotes the fifth thesis', async () => {
      const text = getCheckpoint(page).getByRole("paragraph");

      await expect(text).toContainText(RARE_PERCENT);
      await expect(text).toContainText(RARE_QUOTE);
    });

    await test.step('When they press "Dalej"', async () => {
      await getButton(page, "Dalej").click();
    });

    await test.step("Then they see the sixth question", async () => {
      await expectQuestion(page, sixthQuestion);
      await expect(getCheckpoint(page)).toHaveCount(0);
    });

    await test.step("And the source was asked once", async () => {
      expect(api.countsRequests).toHaveLength(1);
    });
  });
});

// The single axis puzzle is the one card that takes the continue button
// away: a taker who could not guess would be stuck. The quiz is a fixture of
// its own, with two axes: the first gets the axis closeness card after the
// fifth answer, and the puzzle is about the second, after the eleventh.
test.describe("Feature: Questionnaire checkpoints - the single axis puzzle", () => {
  const [START_POLE, END_POLE] = AXIS_PUZZLE_POLES;
  const TWELFTH_QUESTION = AXIS_PUZZLE_QUESTIONS[11];

  const answerNext = async (page: Page, from: number, count: number) => {
    for (const question of AXIS_PUZZLE_QUESTIONS.slice(from, from + count)) {
      await page
        .getByRole("group", { name: question.text })
        .getByRole("button", { name: "Zdecydowanie za", exact: true })
        .click();
    }
  };

  test.beforeEach(async ({ page }) => {
    await mockSurveyApi(page, axisPuzzleSurveyFixture);
  });

  test("Scenario: A taker guesses an axis and sees the reading", async ({
    page,
  }) => {
    await test.step("Given a user opened the sixteen-question quiz with two axes", async () => {
      await openPage(page, QUIZ_PATH);
      await expect(
        page.getByRole("group", { name: AXIS_PUZZLE_QUESTIONS[0].text }),
      ).toBeVisible();
      await expect(getCategoryGroup(page)).toHaveCount(0);
    });

    await test.step('When they answer the first five questions "Zdecydowanie za"', async () => {
      await answerNext(page, 0, 5);
    });

    await test.step('Then a region named "Checkpoint" is shown', async () => {
      await expect(getCheckpoint(page)).toBeVisible();
    });

    await test.step('When they press "Dalej"', async () => {
      await getButton(page, "Dalej").click();
    });

    await test.step('And they answer the next six questions "Zdecydowanie za"', async () => {
      await answerNext(page, 5, 6);
    });

    await test.step(`Then a region named "Checkpoint" is shown with the buttons "${START_POLE}" and "${END_POLE}"`, async () => {
      const options = getCheckpoint(page).getByRole("group");

      await expect(getCheckpoint(page)).toBeVisible();
      await expect(options.getByRole("button")).toHaveText([
        START_POLE,
        END_POLE,
      ]);
      await expect(getCheckpoint(page).getByRole("img")).toHaveAccessibleName(
        `„${START_POLE}” i „${END_POLE}”: wynik ukryty`,
      );
      await expect(getCheckpoint(page)).not.toContainText(/[\d%]/);
    });

    await test.step('And it has no "Dalej" button', async () => {
      await expect(getButton(page, "Dalej")).toHaveCount(0);
      await expect(getButton(page, "Wyłącz checkpointy")).toBeVisible();
    });

    await test.step("And holding Ctrl shows the number of each option", async () => {
      await page.keyboard.down("Control");
      await expect(
        getCheckpoint(page)
          .getByRole("group")
          .getByText(/^[12]$/),
      ).toHaveText(["1", "2"]);
      await page.keyboard.up("Control");
    });

    await test.step(`When they press 2, the number of "${END_POLE}"`, async () => {
      await expect(page.locator("[data-locked]")).toHaveAttribute(
        "data-locked",
        "false",
      );
      await page.keyboard.press("2");
    });

    await test.step("Then the two buttons are gone", async () => {
      await expect(getButton(page, START_POLE)).toHaveCount(0);
      await expect(getButton(page, END_POLE)).toHaveCount(0);
    });

    await test.step(`And the text of the card names "${END_POLE}"`, async () => {
      const text = getCheckpoint(page).getByRole("paragraph");

      await expect(text).toContainText(`„${END_POLE}”`);
      await expect(text).toBeFocused();
      await expect(getCheckpoint(page).getByRole("img")).toHaveAccessibleName(
        `„${START_POLE}” i „${END_POLE}”: bliżej Ci do strony „${END_POLE}”`,
      );
    });

    await test.step('When they press "Dalej"', async () => {
      await getButton(page, "Dalej").click();
    });

    await test.step("Then they see the twelfth question", async () => {
      await expect(
        page.getByRole("group", { name: TWELFTH_QUESTION.text }),
      ).toBeVisible();
      await expect(
        page.getByText(TWELFTH_QUESTION.text, { exact: true }),
      ).toBeVisible();
      await expect(getCheckpoint(page)).toHaveCount(0);
    });
  });
});

// The double axis puzzle is the one card on which a press names a political
// identity. The quiz is a fixture of its own, with three archetypes and no
// axes: after five answers for the first archetype it is the closest by far,
// and the card asks which of the three it is. The rows follow the seed of
// the session, so they are found by name and not by place.
test.describe("Feature: Questionnaire checkpoints - the double axis puzzle", () => {
  const [LEADER, SECOND_ARCHETYPE, THIRD_ARCHETYPE] = ARCHETYPE_NAMES;
  const SIXTH_QUESTION = ARCHETYPE_QUESTIONS[5];

  const getQuestion = (page: Page, text: string) =>
    page.getByRole("group", { name: text });

  test.beforeEach(async ({ page }) => {
    await mockSurveyApi(page, archetypesSurveyFixture);
  });

  test("Scenario: A taker picks the closest character out of three", async ({
    page,
  }) => {
    await test.step("Given a user opened the ten-question quiz with three archetypes", async () => {
      await openPage(page, QUIZ_PATH);
      await expect(
        getQuestion(page, ARCHETYPE_QUESTIONS[0].text),
      ).toBeVisible();
      await expect(getCategoryGroup(page)).toHaveCount(0);
    });

    await test.step('When they answer the first five questions "Zdecydowanie za"', async () => {
      for (const { text } of ARCHETYPE_QUESTIONS.slice(0, 5)) {
        await getQuestion(page, text)
          .getByRole("button", { name: "Zdecydowanie za", exact: true })
          .click();
      }
    });

    await test.step(`Then a region named "Checkpoint" is shown with the buttons "${LEADER}", "${SECOND_ARCHETYPE}" and "${THIRD_ARCHETYPE}"`, async () => {
      const options = getCheckpoint(page).getByRole("group");

      await expect(getCheckpoint(page)).toBeVisible();
      await expect(options.getByRole("button")).toHaveCount(3);

      for (const name of ARCHETYPE_NAMES) {
        await expect(
          options.getByRole("button", { name, exact: true }),
        ).toBeVisible();
      }

      await expect(getCheckpoint(page).getByRole("img")).toHaveAccessibleName(
        "Ukryta postać jest blisko Ciebie",
      );
      await expect(getCheckpoint(page)).not.toContainText(/[\d%]/);
    });

    await test.step('And it has a "Dalej" button', async () => {
      await expect(getButton(page, "Dalej")).toBeVisible();
      await expect(getButton(page, "Wyłącz checkpointy")).toBeVisible();
    });

    await test.step(`When they press "${LEADER}"`, async () => {
      await getButton(page, LEADER).click();
    });

    await test.step("Then the three buttons are gone", async () => {
      for (const name of ARCHETYPE_NAMES) {
        await expect(getButton(page, name)).toHaveCount(0);
      }
    });

    await test.step(`And the card shows "${LEADER}" over its bar and names it in its text`, async () => {
      const text = getCheckpoint(page).getByRole("paragraph");
      const bar = getCheckpoint(page).getByRole("img");

      await expect(
        getCheckpoint(page).getByText(LEADER, { exact: true }),
      ).toBeVisible();
      await expect(bar).toHaveAccessibleName(`${LEADER} jest blisko Ciebie`);
      await expect(text).toContainText(LEADER);
      await expect(text).toBeFocused();
      await expect(getCheckpoint(page)).not.toContainText(/[\d%]/);
    });

    await test.step('When they press "Dalej"', async () => {
      await getButton(page, "Dalej").click();
    });

    await test.step("Then they see the sixth question", async () => {
      await expect(getQuestion(page, SIXTH_QUESTION.text)).toBeVisible();
      await expect(
        page.getByText(SIXTH_QUESTION.text, { exact: true }),
      ).toBeVisible();
      await expect(getCheckpoint(page)).toHaveCount(0);
    });
  });
});

test.describe("Feature: Questionnaire - the funding of a quiz", () => {
  const FUNDING = /^Sfinansowano/;

  test("Scenario: A quiz with a funding tag shows the marking above the footer, one without does not", async ({
    page,
  }) => {
    await test.step("Given a quiz that a programme paid for", async () => {
      await mockSurveyApi(page, {
        ...surveyFixture,
        tags: ["world", "funding-fm"],
      });
    });

    await test.step("When a user opens its questionnaire", async () => {
      await openPage(page, QUIZ_PATH);
    });

    await test.step("Then the marking of the programme ends the page, directly above the footer", async () => {
      const marking = page.getByText(FUNDING);

      await expect(marking).toBeVisible();

      const markingBox = await marking.boundingBox();
      const footerBox = await page.getByRole("contentinfo").boundingBox();

      expect(markingBox).not.toBeNull();
      expect(footerBox).not.toBeNull();
      expect(markingBox?.y).toBeLessThan(footerBox?.y ?? 0);
    });

    await test.step("When the same quiz has no funding tag", async () => {
      await mockSurveyApi(page, { ...surveyFixture, tags: ["world"] });
      await openPage(page, QUIZ_PATH);
    });

    await test.step("Then the page shows no marking", async () => {
      await expect(
        page.getByRole("group", {
          name: "Wybierz 1 najważniejszy dla Ciebie temat.",
        }),
      ).toBeVisible();
      await expect(page.getByText(FUNDING)).toHaveCount(0);
    });
  });
});
