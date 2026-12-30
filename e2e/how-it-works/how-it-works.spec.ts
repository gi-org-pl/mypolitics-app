import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { HAPPY_PATH_WINDOWS } from "../layout/windows";
import { mockSurveyApi } from "../survey/mockSurveyApi";

startWithDecidedConsent();

const HOME_PATH = "/";
const QUIZ_PATH = "/quizzes/qt-2025";
const LIST_PATH = "/quizzes";
const HOW_IT_WORKS_PATH = "/how-it-works";
const TITLE = "Jak działa algorytm myPolitics";
const SAMPLE_NOTE = "Przykładowe odpowiedzi";
const OWN_NOTE = "Twoje odpowiedzi";
// The scenes that tell a screen reader whose answers they draw.
const DRAWN_SCENE_COUNT = 5;
// The character of the sample answers, then of the reader's: for the sea and
// for the peace and quiet, with the last question skipped.
const SAMPLE_MATCH = "Taterniczka";
const OWN_MATCH = "Plażowicz";
const ANSWERS = [
  { question: "Wolę szlak niż plażę.", answer: "Zdecydowanie przeciw" },
  { question: "Lubię wyjazdy bez planu.", answer: "Zdecydowanie przeciw" },
  { question: "Najlepiej odpoczywam nad wodą.", answer: "Zdecydowanie za" },
  { question: "W wakacje trzeba się wyspać.", answer: "Zdecydowanie za" },
  { question: "Najlepszy widok jest ze szczytu.", answer: "Pomiń" },
];

const getScene = (page: Page, name: string) =>
  page.getByRole("main").getByRole("region", { name, exact: true });

const getMatch = (page: Page) =>
  getScene(page, "Najwyższy procent to Twój wynik").getByRole("heading", {
    level: 3,
  });

test.describe("Feature: How a result is calculated", () => {
  for (const { label, size } of HAPPY_PATH_WINDOWS) {
    test(`Scenario: A reader answers the example quiz and follows the answers to a result (${label})`, async ({
      page,
    }) => {
      await test.step("Given a reader is on the page of a quiz", async () => {
        await page.setViewportSize(size);
        await page.emulateMedia({ reducedMotion: "reduce" });
        await mockSurveyApi(page);
        await openPage(page, QUIZ_PATH);
      });

      await test.step("When they want to see how the result is calculated", async () => {
        await page
          .getByRole("main")
          .getByRole("link", { name: "Zobacz, jak liczymy wynik" })
          .click();
      });

      await test.step("Then they see the example quiz with the result of sample answers", async () => {
        await expect(page).toHaveURL(HOW_IT_WORKS_PATH);
        await expect(
          page.getByRole("heading", { level: 1, name: TITLE }),
        ).toBeVisible();
        await expect(page.getByText(SAMPLE_NOTE, { exact: true })).toHaveCount(
          DRAWN_SCENE_COUNT,
        );
        await expect(getMatch(page)).toHaveText(SAMPLE_MATCH);
      });

      await test.step("When they mark a second topic as important", async () => {
        const scene = getScene(page, "Tematy mają swoją wagę");

        await expect(scene.getByText("3 punkty", { exact: true })).toHaveCount(
          1,
        );
        await scene.getByRole("button", { name: "Tempo", exact: true }).click();
      });

      await test.step("Then the answer in it is worth more points too", async () => {
        await expect(
          getScene(page, "Tematy mają swoją wagę").getByText("3 punkty", {
            exact: true,
          }),
        ).toHaveCount(2);
      });

      await test.step("When they answer its five questions", async () => {
        const scene = getScene(page, "Odpowiedź daje punkty");

        for (const { question, answer } of ANSWERS) {
          await expect(
            scene.getByRole("group", { name: question }),
          ).toBeVisible();
          await scene.getByRole("button", { name: answer }).click();
        }
      });

      await test.step("Then every scene is drawn from their answers", async () => {
        await expect(page.getByText(OWN_NOTE, { exact: true })).toHaveCount(
          DRAWN_SCENE_COUNT,
        );
        await expect(getMatch(page)).toHaveText(OWN_MATCH);
      });

      await test.step("When they change an answer beside the compass", async () => {
        await getScene(page, "Dwie osie tworzą kompas")
          .getByRole("group", { name: ANSWERS[0].question })
          .getByRole("button", { name: "Częściowo przeciw" })
          .click();
      });

      await test.step("Then the example quiz has the changed answer too", async () => {
        await expect(
          getScene(page, "Dwie osie tworzą kompas").getByRole("button", {
            name: "Częściowo przeciw",
            pressed: true,
          }),
        ).toBeVisible();
        await expect(
          getScene(page, "Odpowiedź daje punkty").getByAltText(
            "Częściowo przeciw",
          ),
        ).toBeVisible();
      });

      await test.step("When they go on to a real quiz", async () => {
        await page
          .getByRole("main")
          .getByRole("link", { name: "Wybierz quiz" })
          .click();
      });

      await test.step("Then they are on the list of quizzes", async () => {
        await expect(page).toHaveURL(LIST_PATH);
      });
    });
  }

  test("Scenario: A visitor finds the page from the footer", async ({
    page,
  }) => {
    await test.step("Given a visitor is on the home page", async () => {
      await openPage(page, HOME_PATH);
    });

    await test.step("When they follow the footer's link about the results", async () => {
      await page
        .getByRole("contentinfo")
        .getByRole("link", { name: "Jak liczymy wyniki" })
        .click();
    });

    await test.step("Then they are on the page, with its title", async () => {
      await expect(page).toHaveURL(HOW_IT_WORKS_PATH);
      await expect(page).toHaveTitle(new RegExp(TITLE));
      await expect(
        page.getByRole("heading", { level: 1, name: TITLE }),
      ).toBeVisible();
    });
  });
});
