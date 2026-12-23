import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";

startWithDecidedConsent();

const EDU_PATH = "/edu";
const QUIZ_PATH = "/quizzes/europe";
const QUIZ = "myPolitics Europa 3.0 – Jakiej Europy chcesz?";

// Keeps back every answer whose address matches, until it is let through.
const hold = async (page: Page, address: string | RegExp) => {
  let release = () => {};
  const released = new Promise<void>((resolve) => {
    release = resolve;
  });

  await page.route(address, async (route) => {
    await released;
    await route.continue();
  });

  return release;
};

test.describe("Feature: A page that is still starting", () => {
  // Firefox gives up the loads of a page as soon as a link of it is followed,
  // so the app never starts there after the press.
  test.skip(
    ({ browserName }) => browserName === "firefox",
    "the app does not start after the press",
  );

  test("Scenario: A visitor follows a link before the app has started", async ({
    page,
  }) => {
    const startApp = await hold(page, /\/assets\/[^/]+\.js$/);
    const answerQuizPage = await hold(page, /\/quizzes\/europe\/?$/);

    await test.step("Given a page whose scripts have not arrived yet", async () => {
      await page.goto(EDU_PATH, { waitUntil: "commit" });
    });

    await test.step("When they press the card of a quiz", async () => {
      const asked = page.waitForRequest(/\/quizzes\/europe\/?$/);

      await page
        .getByRole("main")
        .getByRole("link", { name: QUIZ, exact: true })
        .first()
        .click({ noWaitAfter: true });
      await asked;
    });

    await test.step("And the app starts before the page of the quiz arrives", async () => {
      startApp();
      await expect(page.locator("html")).toHaveAttribute(
        "data-page-transition",
      );
      answerQuizPage();
    });

    await test.step("Then the page of the quiz opens", async () => {
      await expect(page).toHaveURL(QUIZ_PATH);
      await expect(
        page.getByRole("main").getByRole("heading", { level: 1 }),
      ).toBeVisible();
    });
  });
});
