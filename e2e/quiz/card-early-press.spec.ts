import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { mockQuizBySlug } from "../survey/mockQuizBySlug";

startWithDecidedConsent();

const EDU_PATH = "/edu";
const QUIZ_SLUG = "przyszlosc-europy";
const QUIZ_PATH = `/quizzes/${QUIZ_SLUG}`;
const QUIZ = "myPolitics Europa 3.0 – Jakiej Europy chcesz?";

// Keeps the scripts of the app back until they are let through.
const holdScripts = async (page: Page) => {
  let release = () => {};
  const released = new Promise<void>((resolve) => {
    release = resolve;
  });

  await page.route(/\/assets\/[^/]+\.js$/, async (route) => {
    await released;
    await route.continue();
  });

  return release;
};

test.describe("Feature: The card of a quiz on a page that is still starting", () => {
  test("Scenario: The app takes over the page while a visitor presses a card", async ({
    page,
  }) => {
    const startApp = await holdScripts(page);

    await test.step("Given a page whose scripts have not arrived yet", async () => {
      await mockQuizBySlug(page, { slug: QUIZ_SLUG, title: QUIZ });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(EDU_PATH, { waitUntil: "commit" });
      await expect(page.locator("[data-prehydration]").first()).toBeAttached();
    });

    await test.step("When they press the card of a quiz", async () => {
      await page
        .getByRole("main")
        .getByRole("link", { name: QUIZ, exact: true })
        .hover();
      await page.mouse.down();
    });

    await test.step("And the app takes over before they let go", async () => {
      startApp();
      await expect(page.locator("[data-prehydration]")).toHaveCount(0);
      await page.mouse.up();
    });

    await test.step("Then the page of the quiz opens", async () => {
      await expect(page).toHaveURL(QUIZ_PATH);
      await expect(
        page.getByRole("main").getByRole("heading", { level: 1 }),
      ).toBeVisible();
    });
  });
});
