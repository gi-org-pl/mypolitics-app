import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockQuizBySlug } from "../survey/mockQuizBySlug";
import { mockSurveyApi } from "../survey/mockSurveyApi";
import { mockStudyQuiz } from "./mockStudyQuiz";

startWithDecidedConsent();

const HOME_PATH = "/";
const EDU_PATH = "/edu";
const GUIDE_PATH = "/edu/guide";
const SURVEY_PATH = "/edu/youth-democracy-2027";
const HOME_LINK = "Strona główna";
const FUNDING_LINK = "O projekcie (otwiera się w nowej karcie)";
const NARROW_WINDOW = { width: 360, height: 740 };

const getTitle = (page: Page, name: string) =>
  page.getByRole("heading", { level: 1, name });

const PROGRAMME_QUIZ = "myPolitics Europa 3.0 – Jakiej Europy chcesz?";
const PARTNER_QUIZ = "Witkacy bez tajemnic";
const STUDY_QUIZ = "Moje poglądy obywatelskie";
const STUDY_SLUG = "moje-poglady-obywatelskie";
const STUDY_QUIZ_PATH = `/quizzes/${STUDY_SLUG}`;

test.describe("Feature: The educational section", () => {
  test("Scenario: A teacher opens a quiz of the section from its card", async ({
    page,
  }) => {
    const main = page.getByRole("main");

    await test.step("Given a user is on the section's landing", async () => {
      await mockSurveyApi(page);
      await mockQuizBySlug(page, {
        slug: "przyszlosc-europy",
        title: PROGRAMME_QUIZ,
      });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await openPage(page, EDU_PATH);
    });

    await test.step("Then they see the programme's quizzes and the partners' quizzes", async () => {
      await expect(
        main.getByRole("region", { name: "Quizy edukacyjne", exact: true }),
      ).toBeVisible();
      await expect(
        main
          .getByRole("region", { name: "Quizy partnerów", exact: true })
          .getByRole("link", { name: PARTNER_QUIZ, exact: true }),
      ).toBeVisible();
    });

    await test.step(`When they open "${PROGRAMME_QUIZ}"`, async () => {
      await main
        .getByRole("region", { name: "Quizy edukacyjne", exact: true })
        .getByRole("link", { name: PROGRAMME_QUIZ, exact: true })
        .click();
    });

    await test.step("Then they are on the page of that quiz", async () => {
      await expect(page).toHaveURL("/quizzes/przyszlosc-europy");
      await expect(
        page
          .getByRole("main")
          .getByRole("heading", { level: 1, name: PROGRAMME_QUIZ }),
      ).toBeVisible();
    });
  });

  test("Scenario: A teacher finds the section from the footer and reaches the guide", async ({
    page,
  }) => {
    await test.step("Given a user is on the home page", async () => {
      await openPage(page, HOME_PATH);
    });

    await test.step("When they follow the education link of the footer", async () => {
      await page
        .getByRole("contentinfo")
        .getByRole("link", { name: "Edukacja" })
        .click();
    });

    await test.step("Then they see the section's landing, marked as funded", async () => {
      await expect(page).toHaveURL(EDU_PATH);
      await expect(page).toHaveTitle("Quizy edukacyjne | myPolitics");
      await expect(getTitle(page, "Quizy edukacyjne")).toBeVisible();
      await expect(
        page.getByRole("banner").getByRole("link", { name: HOME_LINK }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: FUNDING_LINK }),
      ).toBeVisible();
    });

    await test.step("When they open all the guide's materials", async () => {
      await page
        .getByRole("link", { name: "Zobacz wszystkie materiały" })
        .click();
    });

    await test.step("Then they see the guide with the lesson step by step and the scenarios", async () => {
      await expect(page).toHaveURL(GUIDE_PATH);
      await expect(
        getTitle(page, "Poradnik myPolitics dla nauczycieli i NGO"),
      ).toBeVisible();
      await expect(
        page.getByRole("region", { name: "Lekcja z quizem krok po kroku" }),
      ).toBeVisible();
      await expect(
        page.getByRole("region", { name: "Scenariusze lekcji" }),
      ).toBeVisible();
    });

    await test.step("Then the header's navigation marks Edu as the current page", async () => {
      await expect(
        page
          .getByRole("banner")
          .getByRole("navigation")
          .getByRole("link", { name: "Edu" }),
      ).toHaveAttribute("aria-current", "page");
    });

    await test.step("When they follow the header's logo", async () => {
      await page
        .getByRole("banner")
        .getByRole("link", { name: HOME_LINK })
        .click();
    });

    await test.step("Then they are back on the home page", async () => {
      await expect(page).toHaveURL(HOME_PATH);
    });
  });

  test("Scenario: A young person learns about the survey and opens its quiz", async ({
    page,
  }) => {
    const participation = page.getByRole("region", { name: "Weź udział" });

    await test.step("Given a user is on the section's landing", async () => {
      await mockSurveyApi(page);
      await mockStudyQuiz(page);
      await mockQuizBySlug(page, { slug: STUDY_SLUG, title: STUDY_QUIZ });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await openPage(page, EDU_PATH);
    });

    await test.step("When they want to know more about the survey", async () => {
      await page.getByRole("link", { name: "Dowiedz się więcej" }).click();
    });

    await test.step("Then they see what it studies and what its report is made of", async () => {
      await expect(page).toHaveURL(SURVEY_PATH);
      await expect(getTitle(page, "Demokracja Młodych 2027")).toBeVisible();
      await expect(
        page.getByRole("region", { name: "Co badamy" }),
      ).toBeVisible();
      await expect(
        page
          .getByRole("region", { name: "Dane i raport" })
          .getByText(/danych z innych quizów myPolitics/),
      ).toBeVisible();
    });

    await test.step("Then the start at the top of the page leads to the survey's quiz", async () => {
      await expect(
        page.getByRole("main").getByRole("link", { name: "Weź udział" }),
      ).toHaveAttribute("href", STUDY_QUIZ_PATH);
    });

    await test.step("When they open the quiz from its card", async () => {
      await participation
        .getByRole("link", { name: STUDY_QUIZ, exact: true })
        .click();
    });

    await test.step("Then they are on the page of the survey's quiz", async () => {
      await expect(page).toHaveURL(STUDY_QUIZ_PATH);
      await expect(getTitle(page, STUDY_QUIZ)).toBeVisible();
    });
  });

  test("Scenario: The funding marks stay readable on a phone", async ({
    page,
  }) => {
    await test.step("Given a user on a phone", async () => {
      await page.setViewportSize(NARROW_WINDOW);
    });

    await test.step("When they open the section's landing", async () => {
      await openPage(page, EDU_PATH);
    });

    await test.step("Then the funding sentence is text and the page does not scroll sideways", async () => {
      await expect(
        page.getByText(
          "Sfinansowano ze środków Narodowego Instytutu Wolności – Centrum Rozwoju Społeczeństwa Obywatelskiego w ramach Rządowego Programu Fundusz Młodzieżowy na lata 2022–2033",
        ),
      ).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        ),
      ).toBeLessThanOrEqual(0);
    });
  });
});
