import { expect, type Locator, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";

startWithDecidedConsent();

// The orientations peeking from the bottom edge of the hero and of the quiz
// tiles rise out of it while a mouse points at them, and stay where they are
// under a finger: on a phone a tap or a scroll over a card must not lift them.

const HOME_PATH = "/";
// How far the row sits below its place at rest, and a wait longer than its
// lift (200 ms).
const REST_OFFSET = 10;
const SETTLE_MS = 400;
// A phone and a tablet held upright, both with a touch screen: the phone shows
// the hero's row, the tablet the tiles' rows as well.
const TOUCH_WINDOWS = [
  { label: "phone, 390 px", size: { width: 390, height: 844 } },
  { label: "tablet, 820 px", size: { width: 820, height: 1180 } },
];
const LAPTOP_WINDOW = { width: 1280, height: 900 };

// How far a peeking row sits below the top of its strip: 10 px at rest, 0
// once lifted.
const measureRowOffset = (row: Element) =>
  Math.round(
    (row
      .querySelector("[data-testid='quiz-orientation-track']")
      ?.getBoundingClientRect().top ?? Number.NaN) -
      row.getBoundingClientRect().top,
  );

const getRowOffsets = async (page: Page) =>
  Promise.all(
    (
      await page
        .getByTestId("quiz-orientation-row")
        .filter({ visible: true })
        .all()
    ).map((row) => row.evaluate(measureRowOffset)),
  );

const getRowOffset = (holder: Locator) =>
  holder.getByTestId("quiz-orientation-row").evaluate(measureRowOffset);

const getHero = (page: Page) =>
  page
    .locator("section")
    .filter({ has: page.getByTestId("quiz-orientation-row") })
    .first();

const getTiles = (page: Page) =>
  page
    .locator(".group")
    .filter({
      has: page.locator("[data-quiz-card-link]"),
    })
    .filter({ has: page.getByTestId("quiz-orientation-row") });

const openHome = async (page: Page) => {
  await openPage(page, HOME_PATH);
  await expect(page.locator("[data-prehydration]")).toHaveCount(0);
};

test.describe("Feature: The orientations peeking from the cards on the home page", () => {
  test.describe("on a touch screen", () => {
    // The finger and the pressed state are driven through the DevTools
    // protocol, which only Chromium speaks; Firefox has no mobile emulation
    // either.
    test.skip(
      ({ browserName }) => browserName !== "chromium",
      "touch is driven through the DevTools protocol",
    );
    test.use({ hasTouch: true, isMobile: true });

    for (const window of TOUCH_WINDOWS) {
      test(`Scenario: A finger on a card does not lift its orientations (${window.label})`, async ({
        page,
      }) => {
        const holders = [getHero(page)];

        await test.step("Given a user opens the home page on a touch screen", async () => {
          await page.setViewportSize(window.size);
          await openHome(page);
          if (window.size.width >= 768) {
            holders.push(getTiles(page).first());
          }
        });

        const session = await page.context().newCDPSession(page);

        await session.send("DOM.enable");
        await session.send("CSS.enable");

        for (const [index, holder] of holders.entries()) {
          const row = holder.getByTestId("quiz-orientation-row");

          await row.scrollIntoViewIfNeeded();
          const box = await row.boundingBox();

          if (!box) throw new Error("the row has no box");
          // A point of the card just above its row.
          const point = { x: box.x + box.width / 2, y: box.y - 30 };

          await test.step("When they put a finger on a card, hold it and drag it up to scroll", async () => {
            await session.send("Input.dispatchTouchEvent", {
              type: "touchStart",
              touchPoints: [point],
            });
            await page.waitForTimeout(SETTLE_MS);
            expect(await getRowOffset(holder)).toBe(REST_OFFSET);
            await session.send("Input.dispatchTouchEvent", {
              type: "touchMove",
              touchPoints: [{ x: point.x, y: point.y - 80 }],
            });
            await page.waitForTimeout(SETTLE_MS);
            await session.send("Input.dispatchTouchEvent", {
              type: "touchEnd",
              touchPoints: [],
            });
            await page.waitForTimeout(SETTLE_MS);
          });

          await test.step("Then its orientations stay below the edge", async () => {
            expect(await getRowOffset(holder)).toBe(REST_OFFSET);
          });

          await test.step("When the card is pressed and hovered under the finger, as a phone's browser marks it", async () => {
            // Chromium's emulated finger does not mark what it presses as
            // active, Safari on a phone does: the state is set by hand.
            const mark = `card-touch-${index}`;

            await holder.evaluate((element, value) => {
              element.setAttribute("data-e2e-pressed", value);
            }, mark);
            const { root } = await session.send("DOM.getDocument");
            const { nodeId } = await session.send("DOM.querySelector", {
              nodeId: root.nodeId,
              selector: `[data-e2e-pressed='${mark}']`,
            });

            await session.send("CSS.forcePseudoState", {
              nodeId,
              forcedPseudoClasses: ["active", "hover"],
            });
            await page.waitForTimeout(SETTLE_MS);
          });

          await test.step("Then its orientations still stay below the edge", async () => {
            expect(await getRowOffset(holder)).toBe(REST_OFFSET);
          });
        }

        await test.step("And no row on the page has lifted", async () => {
          const offsets = await getRowOffsets(page);

          expect(offsets.length).toBeGreaterThan(0);
          expect(new Set(offsets)).toEqual(new Set([REST_OFFSET]));
        });
      });
    }
  });

  test("Scenario: A mouse pointing at a card lifts its orientations", async ({
    page,
  }) => {
    await test.step("Given a user opens the home page on a laptop", async () => {
      await page.setViewportSize(LAPTOP_WINDOW);
      await openHome(page);
    });

    for (const holder of [getHero(page), getTiles(page).first()]) {
      await test.step("Then a card's orientations peek from below its edge", async () => {
        await holder
          .getByTestId("quiz-orientation-row")
          .scrollIntoViewIfNeeded();
        expect(await getRowOffset(holder)).toBe(REST_OFFSET);
      });

      await test.step("When they point at the card", async () => {
        const box = await holder
          .getByTestId("quiz-orientation-row")
          .boundingBox();

        if (!box) throw new Error("the row has no box");
        await page.mouse.move(box.x + box.width / 2, box.y - 30);
      });

      await test.step("Then its orientations rise out of the edge", async () => {
        await expect.poll(() => getRowOffset(holder)).toBe(0);
      });

      await test.step("When the mouse leaves the card", async () => {
        await page.mouse.move(0, 0);
      });

      await test.step("Then its orientations sink back", async () => {
        await expect.poll(() => getRowOffset(holder)).toBe(REST_OFFSET);
      });
    }
  });

  test("Scenario: The keyboard's focus on a card lifts its orientations", async ({
    page,
  }) => {
    const tile = getTiles(page).first();

    await test.step("Given a user opens the home page on a laptop", async () => {
      await page.setViewportSize(LAPTOP_WINDOW);
      await openHome(page);
      await tile.scrollIntoViewIfNeeded();
    });

    await test.step("When they reach a quiz card with the Tab key", async () => {
      await tile.locator("[data-quiz-card-link]").focus();
      await page.keyboard.press("Shift+Tab");
      await page.keyboard.press("Tab");
      await expect(tile.locator("[data-quiz-card-link]")).toBeFocused();
    });

    await test.step("Then its orientations rise out of the edge", async () => {
      await expect.poll(() => getRowOffset(tile)).toBe(0);
    });
  });
});
