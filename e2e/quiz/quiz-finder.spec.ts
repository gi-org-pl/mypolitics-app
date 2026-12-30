import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { HAPPY_PATH_WINDOWS } from "../layout/windows";
import { mockQuizBySlug } from "../survey/mockQuizBySlug";
import { mockSurveyApi } from "../survey/mockSurveyApi";

startWithDecidedConsent();

const HOME_PATH = "/";
const LIST_PATH = "/quizzes";
const SECTION_NAME = "Znajdź quiz dla siebie";
const ANSWERS = ["Temat: Historia", "Wynik: Partie", "Czas: do 10 min"];

const getSection = (page: Page) =>
  page.getByRole("region", { name: SECTION_NAME });

const answer = async (page: Page, question: string, name: string) => {
  await getSection(page)
    .getByRole("radiogroup", { name: question })
    .getByRole("radio", { name })
    .click();
};

test.describe("Feature: Finding a quiz with the quiz finder", () => {
  for (const window of HAPPY_PATH_WINDOWS) {
    test(`Scenario: A visitor answers the finder's questions and opens a quiz it found (${window.label})`, async ({
      page,
    }) => {
      await test.step(`Given a user is on the home page on a ${window.name}`, async () => {
        await mockSurveyApi(page);
        await mockQuizBySlug(page, {
          slug: "test-polityczny-lat-90",
          title: "Polskie Lata 90.",
        });
        await page.setViewportSize(window.size);
        await openPage(page, HOME_PATH);
        await getSection(page).scrollIntoViewIfNeeded();
      });

      await test.step("When they answer the three questions", async () => {
        await answer(page, "Co Cię interesuje?", "Historia");
        await answer(page, "Co ma pokazać wynik?", "Partie");
        await answer(page, "Ile masz czasu?", "do 10 min");
      });

      await test.step("Then their answers are pills and the quizzes found follow, the best fit first", async () => {
        await expect(
          getSection(page)
            .getByRole("list", { name: "Twoje odpowiedzi" })
            .getByRole("button"),
        ).toHaveText(ANSWERS);
        await expect(page).toHaveURL(/[?&]finder=history\.party\.short/);
        await expect(
          getSection(page).getByRole("link", { name: "Polskie Lata 90." }),
        ).toBeFocused();
      });

      await test.step("When they open the first quiz", async () => {
        await getSection(page)
          .getByRole("link", { name: "Polskie Lata 90." })
          .click();
      });

      await test.step("Then the quiz's page opens", async () => {
        await expect(page).toHaveURL("/quizzes/test-polityczny-lat-90");
        await expect(
          page
            .getByRole("main")
            .getByRole("heading", { level: 1, name: "Polskie Lata 90." }),
        ).toBeVisible();
      });
    });
  }

  test("Scenario: A visitor on a 320 px screen reads which question they are at", async ({
    page,
  }) => {
    const place = getSection(page).getByText("pytanie 1 z 3");

    await test.step("Given a user opens the list of all quizzes on a 320 px wide screen", async () => {
      await page.setViewportSize({ width: 320, height: 740 });
      await openPage(page, LIST_PATH);
    });

    await test.step("Then the place of the question is whole, with the pictures of the answers beside it", async () => {
      await expect(place).toBeVisible();
      expect(
        await place.evaluate((text) => {
          const pictures = text.nextElementSibling;

          return {
            cutOff: text.scrollWidth - text.clientWidth,
            covered:
              text.getBoundingClientRect().right >
              (pictures?.getBoundingClientRect().left ?? 0),
          };
        }),
      ).toEqual({ cutOff: 0, covered: false });
    });
  });

  test("Scenario: The finder leads the list of all quizzes and leaves its filters alone", async ({
    page,
  }) => {
    const main = page.getByRole("main");

    await test.step("Given a user opens the list of all quizzes", async () => {
      await openPage(page, LIST_PATH);
    });

    await test.step("Then the finder comes after the heading and before the toolbar", async () => {
      const heading = main.getByRole("heading", {
        level: 1,
        name: "Wszystkie quizy",
      });
      const search = main.getByRole("searchbox");

      await expect(getSection(page)).toBeVisible();
      expect(
        await heading.evaluate(
          (node, section) =>
            Boolean(
              section &&
                node.compareDocumentPosition(section) &
                  Node.DOCUMENT_POSITION_FOLLOWING,
            ),
          await getSection(page).elementHandle(),
        ),
      ).toBe(true);
      expect(
        await getSection(page).evaluate(
          (node, field) =>
            Boolean(
              field &&
                node.compareDocumentPosition(field) &
                  Node.DOCUMENT_POSITION_FOLLOWING,
            ),
          await search.elementHandle(),
        ),
      ).toBe(true);
    });

    await test.step("When they answer the three questions", async () => {
      await answer(page, "Co Cię interesuje?", "Historia");
      await answer(page, "Co ma pokazać wynik?", "Partie");
      await answer(page, "Ile masz czasu?", "do 10 min");
    });

    await test.step("Then the finder lists its quizzes and the address holds only its answers", async () => {
      await expect(
        getSection(page)
          .getByRole("list", { name: "Twoje odpowiedzi" })
          .getByRole("button"),
      ).toHaveText(ANSWERS);
      await expect(
        getSection(page).getByRole("link", { name: "Polskie Lata 90." }),
      ).toBeFocused();
      await expect(page).toHaveURL(`${LIST_PATH}?finder=history.party.short`);
      await expect(main.getByRole("tabpanel").getByRole("link")).toHaveCount(
        14,
      );
    });
  });

  test("Scenario: The finder follows the address to a link, back and forward", async ({
    page,
  }) => {
    const pills = getSection(page)
      .getByRole("list", { name: "Twoje odpowiedzi" })
      .getByRole("button");
    const firstQuestion = getSection(page).getByRole("radiogroup", {
      name: "Co Cię interesuje?",
    });

    await test.step("Given a user opens a link with two answers and gives the third", async () => {
      await openPage(page, `${LIST_PATH}?finder=history.party`);
      await answer(page, "Ile masz czasu?", "do 10 min");
      await expect(pills).toHaveText(ANSWERS);
      await expect(page).toHaveURL(`${LIST_PATH}?finder=history.party.short`);
    });

    await test.step("When they press the header's link to the list", async () => {
      await page
        .getByRole("banner")
        .getByRole("link", { name: "Quizy", exact: true })
        .click();
    });

    await test.step("Then the address has no answers and the finder asks its first question", async () => {
      await expect(page).toHaveURL(LIST_PATH);
      await expect(firstQuestion).toBeVisible();
      await expect(pills).toHaveCount(0);
    });

    await test.step("When they go back", async () => {
      await page.goBack();
    });

    await test.step("Then their answers are pills again", async () => {
      await expect(page).toHaveURL(`${LIST_PATH}?finder=history.party.short`);
      await expect(pills).toHaveText(ANSWERS);
    });

    await test.step("When they go forward", async () => {
      await page.goForward();
    });

    await test.step("Then the finder asks its first question again", async () => {
      await expect(page).toHaveURL(LIST_PATH);
      await expect(firstQuestion).toBeVisible();
      await expect(pills).toHaveCount(0);
    });
  });
});
