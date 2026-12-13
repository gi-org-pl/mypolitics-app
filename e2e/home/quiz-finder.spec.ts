import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { HAPPY_PATH_WINDOWS } from "../layout/windows";
import { mockSurveyApi } from "../survey/mockSurveyApi";

startWithDecidedConsent();

const HOME_PATH = "/";
const SECTION_NAME = "Znajdź quiz dla siebie";

const getSection = (page: Page) =>
  page.getByRole("region", { name: SECTION_NAME });

const answer = async (page: Page, question: string, name: string) => {
  await getSection(page)
    .getByRole("radiogroup", { name: question })
    .getByRole("radio", { name })
    .click();
};

test.describe("Feature: Finding a quiz on the home page", () => {
  for (const window of HAPPY_PATH_WINDOWS) {
    test(`Scenario: A visitor answers the finder's questions and opens a quiz it found (${window.label})`, async ({
      page,
    }) => {
      await test.step(`Given a user is on the home page on a ${window.name}`, async () => {
        await mockSurveyApi(page);
        await page.setViewportSize(window.size);
        await openPage(page, HOME_PATH);
        await getSection(page).scrollIntoViewIfNeeded();
      });

      await test.step("When they answer the three questions", async () => {
        await answer(page, "Co Cię ciekawi?", "Historia");
        await answer(page, "Co ma pokazać wynik?", "Partie");
        await answer(page, "Ile masz czasu?", "do 10 min");
      });

      await test.step("Then their answers are pills and the quizzes found follow, the best fit first", async () => {
        await expect(
          getSection(page)
            .getByRole("list", { name: "Twoje odpowiedzi" })
            .getByRole("button"),
        ).toHaveText(["Temat: Historia", "Wynik: Partie", "Czas: do 10 min"]);
        await expect(page).toHaveURL(/[?&]znajdz=history\.party\.short/);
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
        await expect(page).toHaveURL("/quizzes/polskie-lata-90");
        await expect(
          page.getByRole("main").getByRole("heading", { level: 1 }),
        ).toBeVisible();
      });
    });
  }
});
