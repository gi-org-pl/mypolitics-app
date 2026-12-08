import { expect, type Locator, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockSurveyApi } from "../survey/mockSurveyApi";

startWithDecidedConsent();

// The start of a quiz - the hero's "Rozpocznij quiz", the play disc of a
// quiz card and the "Rozwiąż quiz" of a landing page - grows the three bars
// of the myPolitics sign out of its triangle while a mouse points at it or
// the keyboard focuses it, and only sinks a little under a finger. Every one
// of them still leads where it led.

const HOME_PATH = "/";
const LANDING_PATH = "/quizzes/mypolitics";
const SURVEY_PATH = "/surveys/mypolitics";
const LAPTOP_WINDOW = { width: 1280, height: 900 };
const PHONE_WINDOW = { width: 390, height: 844 };
// The top bar of the sign is 6 px long once grown, and nothing at rest.
const GROWN_WIDTH = 6;
// Longer than the growth (300 ms and two staggers of 60 ms).
const SETTLE_MS = 600;

const getTopBar = (start: Locator) =>
  start.locator("[data-start-bars] > span:first-child > span").first();

const getTopBarWidth = async (start: Locator) =>
  Math.round((await getTopBar(start).boundingBox())?.width ?? Number.NaN);

const getHeroStart = (page: Page) =>
  page.getByRole("link", { name: "Rozpocznij quiz" });

const getTiles = (page: Page) =>
  page
    .locator(".group")
    .filter({ has: page.locator("[data-quiz-card-link]") })
    .filter({ has: page.getByTestId("quiz-orientation-row") });

const openHydrated = async (page: Page, path: string) => {
  await openPage(page, path);
  await expect(page.locator("[data-prehydration]")).toHaveCount(0);
};

test.describe("Feature: The start buttons of a quiz", () => {
  test.beforeEach(async ({ page }) => {
    await mockSurveyApi(page);
  });

  test("Scenario: A mouse on the hero's start grows the bars, and the start opens the questionnaire", async ({
    page,
  }) => {
    const start = getHeroStart(page);

    await test.step("Given a user opens the home page on a laptop", async () => {
      await page.setViewportSize(LAPTOP_WINDOW);
      await openHydrated(page, HOME_PATH);
    });

    await test.step("Then the start shows the plain triangle", async () => {
      expect(await getTopBarWidth(start)).toBe(0);
    });

    await test.step("When they point at the start", async () => {
      await start.hover();
    });

    await test.step("Then the bars of the sign grow out of the triangle", async () => {
      await expect.poll(() => getTopBarWidth(start)).toBe(GROWN_WIDTH);
    });

    await test.step("When they press it", async () => {
      await start.click();
    });

    await test.step("Then the questionnaire of the identity quiz opens", async () => {
      await expect(page).toHaveURL(SURVEY_PATH);
    });
  });

  test("Scenario: The keyboard's focus on the start of a landing page grows its bars, and Enter opens the questionnaire", async ({
    page,
  }) => {
    const start = page.getByRole("link", { name: "Rozwiąż quiz" }).first();

    await test.step("Given a user opens the landing page of a quiz on a laptop", async () => {
      await page.setViewportSize(LAPTOP_WINDOW);
      await openHydrated(page, LANDING_PATH);
    });

    await test.step('When they reach "Rozwiąż quiz" with the Tab key', async () => {
      await start.focus();
      await page.keyboard.press("Shift+Tab");
      await page.keyboard.press("Tab");
      await expect(start).toBeFocused();
    });

    await test.step("Then the bars of the sign grow out of its triangle", async () => {
      await expect.poll(() => getTopBarWidth(start)).toBe(GROWN_WIDTH);
    });

    await test.step("When they press Enter", async () => {
      await page.keyboard.press("Enter");
    });

    await test.step("Then the questionnaire of the quiz opens", async () => {
      await expect(page).toHaveURL(SURVEY_PATH);
    });
  });

  test("Scenario: A mouse on a quiz tile grows the bars in its play disc, and the tile opens the quiz's page", async ({
    page,
  }) => {
    const tile = getTiles(page).first();
    const link = tile.locator("[data-quiz-card-link]");

    await test.step("Given a user opens the home page on a laptop", async () => {
      await page.setViewportSize(LAPTOP_WINDOW);
      await openHydrated(page, HOME_PATH);
      await tile.scrollIntoViewIfNeeded();
    });

    await test.step("Then the play disc shows the plain triangle", async () => {
      expect(await getTopBarWidth(tile)).toBe(0);
    });

    await test.step("When they point at the tile", async () => {
      await tile.hover();
    });

    await test.step("Then the bars grow out of the triangle of its disc", async () => {
      await expect.poll(() => getTopBarWidth(tile)).toBe(GROWN_WIDTH);
    });

    const href = await link.getAttribute("href");

    await test.step("When they press the tile", async () => {
      await tile.click();
    });

    await test.step("Then the landing page of its quiz opens", async () => {
      expect(href).toMatch(/^\/quizzes\//);
      await expect(page).toHaveURL(href ?? "");
    });
  });

  test("Scenario: Under reduced motion the start stands still and still opens the questionnaire", async ({
    page,
  }) => {
    const start = getHeroStart(page);

    await test.step("Given a user who asked the system for less motion opens the home page", async () => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize(LAPTOP_WINDOW);
      await openHydrated(page, HOME_PATH);
    });

    await test.step("When they point at the start", async () => {
      await start.hover();
      await page.waitForTimeout(SETTLE_MS);
    });

    await test.step("Then it has no bars and does not move", async () => {
      await expect(start.locator("[data-start-bars]")).toHaveCount(0);
      await expect(start).not.toHaveClass(/active:scale-96/);
    });

    await test.step("When they press it", async () => {
      await start.click();
    });

    await test.step("Then the questionnaire of the identity quiz opens", async () => {
      await expect(page).toHaveURL(SURVEY_PATH);
    });
  });

  test.describe("on a touch screen", () => {
    // The pressed state is driven through the DevTools protocol, which only
    // Chromium speaks; Firefox has no mobile emulation either.
    test.skip(
      ({ browserName }) => browserName !== "chromium",
      "touch is driven through the DevTools protocol",
    );
    test.use({ hasTouch: true, isMobile: true });

    test("Scenario: A finger on the start only presses it, and a tap opens the questionnaire", async ({
      page,
    }) => {
      const start = getHeroStart(page);

      await test.step("Given a user opens the home page on a phone", async () => {
        await page.setViewportSize(PHONE_WINDOW);
        await openHydrated(page, HOME_PATH);
      });

      await test.step("When the start is pressed and hovered under a finger, as a phone's browser marks it", async () => {
        // Chromium's emulated finger does not mark what it presses as active,
        // Safari on a phone does: the state is set by hand.
        const session = await page.context().newCDPSession(page);

        await session.send("DOM.enable");
        await session.send("CSS.enable");
        await start.evaluate((element) => {
          element.setAttribute("data-e2e-pressed", "hero-start");
        });
        const { root } = await session.send("DOM.getDocument");
        const { nodeId } = await session.send("DOM.querySelector", {
          nodeId: root.nodeId,
          selector: "[data-e2e-pressed='hero-start']",
        });

        await session.send("CSS.forcePseudoState", {
          nodeId,
          forcedPseudoClasses: ["active", "hover"],
        });
        await page.waitForTimeout(SETTLE_MS);
      });

      await test.step("Then it sinks a little and grows no bars", async () => {
        expect(
          await start.evaluate((element) => getComputedStyle(element).scale),
        ).toBe("0.96");
        expect(await getTopBarWidth(start)).toBe(0);
      });

      await test.step("When they tap it", async () => {
        await start.tap();
      });

      await test.step("Then the questionnaire of the identity quiz opens", async () => {
        await expect(page).toHaveURL(SURVEY_PATH);
      });
    });
  });
});
