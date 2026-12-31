import { expect, type Locator, type Page, test } from "@playwright/test";

import {
  MOTION_DURATION_MS,
  MOTION_PAUSE_STORAGE_KEY,
} from "../../src/constants/motion";
import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockResultsApi } from "./mockResultsApi";
import {
  AXES_MODULE_TITLE,
  GROUP_NAMES,
  IDENTITY_MODULE_TITLE,
  motionSectionsFixture,
  motionSurveyFixture,
  PARTIES_MODULE_TITLE,
  RANKING_MODULE_TITLE,
} from "./motion-result.fixture";
import { RESULT_ID } from "./result.fixture";

startWithDecidedConsent();

const RESULT_PATH = `/results/${RESULT_ID}`;
// The sign-in page, which brings the visitor back to the result.
const SIGN_IN_ADDRESS = /\/sign-in\?next=/;
// A desktop window: the modules stand in two columns. The shorter one leaves
// room below the ranking to scroll its foot to the top of the window.
const DESKTOP_VIEWPORT = { width: 1440, height: 900 };
const SHORT_DESKTOP_VIEWPORT = { width: 1440, height: 700 };
// Longer than the longest change of state moves (MOTION_LONG_DURATION_MS, 600
// ms), with room for the last frame.
const MOTION_MS = 700;
// How far something may be off where it should be, in pixels.
const TOLERANCE_PX = 2;

// The selector of a module card by its title, and of the control at its
// foot that folds and unfolds it.
const moduleSelector = (title: string) => `main section[aria-label="${title}"]`;
const foldSelector = (title: string) =>
  `${moduleSelector(title)} button[aria-expanded][aria-label^="Pokaż"]`;

const getModule = (page: Page, title: string) =>
  page.getByRole("main").getByRole("region", { name: title, exact: true });

// One frame as it was painted: the time of the frame (the time its
// animations were sampled at) and the tops of the tracked elements.
interface TrackedFrame {
  time: number;
  tops: (number | null)[];
}

// The tops in the window of the first live element (not in content that is
// leaving) of each selector, as the frames are painted, until `ms` after `act`
// is over: one row per frame. The first row is read before `act` runs. The
// time is counted from the end of `act`, because a press alone can take longer
// than the movement it starts.
//
// The browser itself measures the frames: what an IntersectionObserver
// reports is taken after the page has settled the layout of the frame (a
// ResizeObserver that holds a box at its old height, or scrolls the page
// after it) and right before the frame is painted. A read of our own would
// come after the paint, where WebKit already gives a later moment of an
// animation, or a change that no frame has shown yet.
const trackFrames = async (
  page: Page,
  selectors: string[],
  act: () => Promise<void>,
  ms = MOTION_MS,
): Promise<TrackedFrame[]> => {
  await page.evaluate((list) => {
    const find = () =>
      list.map((selector) =>
        Array.from(document.querySelectorAll(selector)).find(
          (candidate) => !candidate.closest("[inert]"),
        ),
      );
    const getTops = (elements: (Element | undefined)[]) =>
      elements.map((element) => element?.getBoundingClientRect().top ?? null);
    const tracking = { end: Number.POSITIVE_INFINITY };
    const frames = [{ time: performance.now(), tops: getTops(find()) }];

    const done = new Promise<TrackedFrame[]>((resolve) => {
      const tick = (time: number) => {
        const elements = find();
        const observer = new IntersectionObserver((entries) => {
          observer.disconnect();

          // An element that went away before the paint has no place in it.
          if (elements.every((element) => element?.isConnected ?? true)) {
            frames.push({
              time,
              tops: elements.map(
                (element) =>
                  entries.find(({ target }) => target === element)
                    ?.boundingClientRect.top ?? null,
              ),
            });
          }

          if (performance.now() < tracking.end) {
            requestAnimationFrame(tick);
          } else {
            resolve(frames);
          }
        });

        // Firefox brings an animation that runs outside the main thread up
        // to date only when it is asked for a place.
        getTops(elements);

        // The root is always there, so every frame is reported.
        for (const target of [document.documentElement, ...elements]) {
          if (target) observer.observe(target);
        }
      };

      requestAnimationFrame(tick);
    });

    Object.assign(window, { trackedFrames: done, tracking });
  }, selectors);
  await act();

  return page.evaluate((duration) => {
    const { tracking, trackedFrames } = window as unknown as {
      tracking: { end: number };
      trackedFrames: Promise<TrackedFrame[]>;
    };

    tracking.end = performance.now() + duration;

    return trackedFrames;
  }, ms);
};

// The tops of `trackFrames`, one row per painted frame.
const trackTops = async (
  page: Page,
  selectors: string[],
  act: () => Promise<void>,
  ms = MOTION_MS,
): Promise<(number | null)[][]> =>
  (await trackFrames(page, selectors, act, ms)).map(({ tops }) => tops);

// How far each tracked element got from where it was before, at most.
const getDrifts = (rows: (number | null)[][]) =>
  rows[0].map((first, column) =>
    Math.max(
      ...rows.map((row) =>
        first === null || row[column] === null
          ? 0
          : Math.abs((row[column] ?? 0) - first),
      ),
    ),
  );

const getScrollY = (page: Page) => page.evaluate(() => window.scrollY);

// How far the page reaches below the bottom of its footer, and how long it
// is down to that bottom.
const getContentLength = (page: Page) =>
  page
    .getByRole("contentinfo")
    .evaluate(
      (footer) => footer.getBoundingClientRect().bottom + window.scrollY,
    );
const getEmptySpaceBelowFooter = async (page: Page) =>
  (await page.evaluate(() => document.documentElement.scrollHeight)) -
  (await getContentLength(page));

// Scrolls the page so that the top of `locator` is `top` pixels from the
// top of the window.
const placeInWindow = async (locator: Locator, top: number) => {
  await locator.evaluate((element, wanted) => {
    window.scrollBy({
      top: element.getBoundingClientRect().top - wanted,
      behavior: "instant",
    });
  }, top);
};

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

const openResult = async (page: Page, viewport = DESKTOP_VIEWPORT) => {
  await page.setViewportSize(viewport);
  await mockResultsApi(page, {
    survey: motionSurveyFixture,
    sections: motionSectionsFixture,
  });
  await openPage(page, RESULT_PATH);
  await expect(getModule(page, RANKING_MODULE_TITLE)).toBeVisible();
  await expect(getModule(page, IDENTITY_MODULE_TITLE)).toBeVisible();
};

test.describe("Feature: How the result modules move from one state to the next", () => {
  test("Scenario: A user unfolds a ranking and folds it again from far down, and the page does not jump", async ({
    page,
  }) => {
    const ranking = getModule(page, RANKING_MODULE_TITLE);

    await test.step("Given a user reads their result on a desktop", async () => {
      await openResult(page, SHORT_DESKTOP_VIEWPORT);
    });

    await test.step('When they press "Pokaż wszystkie"', async () => {
      const scrollY = await getScrollY(page);
      const rows = await trackTops(
        page,
        [
          moduleSelector(RANKING_MODULE_TITLE),
          moduleSelector(IDENTITY_MODULE_TITLE),
          foldSelector(RANKING_MODULE_TITLE),
        ],
        () => ranking.getByRole("button", { name: "Pokaż wszystkie" }).click(),
      );
      const [cardDrift, otherColumnDrift] = getDrifts(rows);
      const controlTops = rows.map((row) => row[2] ?? 0);

      await test.step("Then the card and the other column stay where they were, and the page is not scrolled", async () => {
        expect(cardDrift).toBeLessThanOrEqual(TOLERANCE_PX);
        expect(otherColumnDrift).toBeLessThanOrEqual(TOLERANCE_PX);
        expect(await getScrollY(page)).toBe(scrollY);
      });

      await test.step("And the control moves down smoothly under the rows that come in, never jumping", async () => {
        const steps = controlTops
          .slice(1)
          .map((top, index) => top - controlTops[index]);

        expect(controlTops.at(-1)).toBeGreaterThan(controlTops[0] + 100);
        expect(Math.min(...steps)).toBeGreaterThanOrEqual(-TOLERANCE_PX);
        expect(Math.max(...steps)).toBeLessThan(
          (controlTops.at(-1) ?? 0) - controlTops[0],
        );
      });
    });

    await test.step('When they scroll down to "Pokaż mniej" and press it near the top of the window', async () => {
      const control = ranking.getByRole("button", { name: "Pokaż mniej" });

      await expect.poll(() => countMoving(ranking)).toBe(0);
      await placeInWindow(control, 120);

      const scrollY = await getScrollY(page);
      const rows = await trackTops(
        page,
        [foldSelector(RANKING_MODULE_TITLE)],
        () => control.click(),
      );

      await test.step("Then the control stays where it was in every frame: the page follows the fold", async () => {
        expect(getDrifts(rows)[0]).toBeLessThanOrEqual(TOLERANCE_PX);
        expect(await getScrollY(page)).toBeLessThan(scrollY);
        await expect(
          ranking.getByRole("button", { name: "Pokaż wszystkie" }),
        ).toBeInViewport();
      });
    });
  });

  test("Scenario: A user folds a ranking at the end of the page, and the other column stays put until they leave the page", async ({
    page,
  }) => {
    const parties = getModule(page, PARTIES_MODULE_TITLE);

    await test.step("Given a user on a desktop unfolded the last ranking of the page and scrolled to its end", async () => {
      await openResult(page);
      await parties.getByRole("button", { name: "Pokaż wszystkie" }).click();
      await expect.poll(() => countMoving(parties)).toBe(0);
      await page.evaluate(() =>
        window.scrollTo({
          top: document.documentElement.scrollHeight,
          behavior: "instant",
        }),
      );
    });

    await test.step('When they press "Pokaż mniej", which makes the page shorter', async () => {
      const scrollY = await getScrollY(page);
      const rows = await trackTops(
        page,
        [
          moduleSelector(IDENTITY_MODULE_TITLE),
          moduleSelector(PARTIES_MODULE_TITLE),
        ],
        () => parties.getByRole("button", { name: "Pokaż mniej" }).click(),
      );

      await test.step("Then nothing that did not change moves - the other column and the card itself - and the page is not scrolled", async () => {
        const [otherColumnDrift, cardDrift] = getDrifts(rows);

        expect(otherColumnDrift).toBeLessThanOrEqual(TOLERANCE_PX);
        expect(cardDrift).toBeLessThanOrEqual(TOLERANCE_PX);
        expect(await getScrollY(page)).toBe(scrollY);
      });
    });

    await test.step('When they follow "Zaloguj się" in the header to a shorter page, without scrolling', async () => {
      const keptLength = await page.evaluate(
        () => document.documentElement.scrollHeight,
      );

      // The fold left empty space below the footer, kept so that nothing
      // moved while the visitor stays on the page.
      expect(await getEmptySpaceBelowFooter(page)).toBeGreaterThan(
        TOLERANCE_PX,
      );

      await page
        .getByRole("banner")
        .getByRole("link", { name: "Zaloguj się" })
        .click();
      await expect(page).toHaveURL(SIGN_IN_ADDRESS);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

      await test.step("Then the page ends with its footer, with no empty space kept for the page before", async () => {
        await expect
          .poll(() => getEmptySpaceBelowFooter(page))
          .toBeLessThanOrEqual(TOLERANCE_PX);
        expect(await getContentLength(page)).toBeLessThan(keptLength);
      });
    });
  });

  test("Scenario: A user opens the second group of axes, and its heading travels to the top of the card", async ({
    page,
  }) => {
    const axes = getModule(page, AXES_MODULE_TITLE);
    const [firstGroup, secondGroup] = GROUP_NAMES;
    let groupTops: number[] = [];

    await test.step("Given a user reads the groups of axes on a desktop", async () => {
      await openResult(page);
      await placeInWindow(axes, 120);
      groupTops = await axes
        .locator("[data-motion-id]")
        .evaluateAll((parts) =>
          parts.map((part) => part.getBoundingClientRect().top),
        );
      expect(groupTops).toHaveLength(GROUP_NAMES.length);
    });

    await test.step(`When they open "${secondGroup}"`, async () => {
      const scrollY = await getScrollY(page);
      const frames = await trackFrames(
        page,
        [
          moduleSelector(AXES_MODULE_TITLE),
          moduleSelector(IDENTITY_MODULE_TITLE),
          `${moduleSelector(AXES_MODULE_TITLE)} [data-motion-id]`,
        ],
        () =>
          axes
            .getByRole("button", { name: `Pokaż grupę: ${secondGroup}` })
            .click(),
      );
      const rows = frames.map(({ tops }) => tops);
      // From the first frame drawn after the press: the heading that is
      // tracked is then the one of the open group.
      const allTops = rows.map((row) => row[2] ?? 0);
      const headingFrames = frames
        .map(({ time }, index) => ({ time, top: allTops[index] }))
        .slice(
          allTops.findIndex((top) => Math.abs(top - allTops[0]) > TOLERANCE_PX),
        );
      const headingTops = headingFrames.map(({ top }) => top);

      await test.step("Then the card and the other column stay where they were, and the page is not scrolled", async () => {
        const [cardDrift, otherColumnDrift] = getDrifts(rows);

        expect(cardDrift).toBeLessThanOrEqual(TOLERANCE_PX);
        expect(otherColumnDrift).toBeLessThanOrEqual(TOLERANCE_PX);
        expect(await getScrollY(page)).toBe(scrollY);
      });

      await test.step("And the heading of the group travels from its place in the list to the top of the card, never jumping", async () => {
        const steps = headingTops
          .slice(1)
          .map((top, index) => top - headingTops[index]);

        expect(headingTops[0]).toBeGreaterThan(groupTops[0] + 10);
        expect(
          Math.abs((headingTops.at(-1) ?? 0) - groupTops[0]),
        ).toBeLessThanOrEqual(TOLERANCE_PX);
        expect(Math.max(...steps)).toBeLessThanOrEqual(TOLERANCE_PX);

        // How much further the heading went in a frame than the move goes
        // in that time at twice its average pace, which the eased move never
        // reaches. A jump covers the whole way in one frame; a frame that
        // the browser draws late only gives the move more time.
        const distance = groupTops[1] - groupTops[0];
        const overshoots = headingFrames
          .slice(1)
          .map(
            ({ time, top }, index) =>
              headingFrames[index].top -
              top -
              (2 * distance * (time - headingFrames[index].time)) /
                MOTION_DURATION_MS,
          );

        expect(Math.max(...overshoots)).toBeLessThanOrEqual(TOLERANCE_PX);
      });
    });

    await test.step("When they go back to the groups", async () => {
      const scrollY = await getScrollY(page);
      const rows = await trackTops(
        page,
        [
          moduleSelector(AXES_MODULE_TITLE),
          moduleSelector(IDENTITY_MODULE_TITLE),
        ],
        () =>
          axes
            .getByRole("button", {
              name: `Wróć do grup, zamknij grupę: ${secondGroup}`,
            })
            .click(),
      );

      await test.step("Then the card and the other column stay where they were, and the control of the group has the focus", async () => {
        const [cardDrift, otherColumnDrift] = getDrifts(rows);

        expect(cardDrift).toBeLessThanOrEqual(TOLERANCE_PX);
        expect(otherColumnDrift).toBeLessThanOrEqual(TOLERANCE_PX);
        expect(await getScrollY(page)).toBe(scrollY);
        await expect(
          axes.getByRole("button", { name: `Pokaż grupę: ${secondGroup}` }),
        ).toBeFocused();
        await expect(
          axes.getByRole("button", { name: `Pokaż grupę: ${firstGroup}` }),
        ).toBeVisible();
      });
    });
  });

  test("Scenario: A user opens and closes the ranking of the identity, and the other column stays put", async ({
    page,
  }) => {
    const identity = getModule(page, IDENTITY_MODULE_TITLE);

    await test.step("Given a user reads the identity on a desktop", async () => {
      await openResult(page);
      await placeInWindow(identity, 200);
    });

    for (const step of ["opens", "closes"]) {
      await test.step(`When they ${step} the ranking`, async () => {
        const scrollY = await getScrollY(page);
        const rows = await trackTops(
          page,
          [
            moduleSelector(IDENTITY_MODULE_TITLE),
            moduleSelector(RANKING_MODULE_TITLE),
          ],
          () => identity.getByRole("button", { name: "Ranking" }).click(),
        );

        await test.step("Then the card and the other column stay where they were, and the page is not scrolled", async () => {
          const [cardDrift, otherColumnDrift] = getDrifts(rows);

          expect(cardDrift).toBeLessThanOrEqual(TOLERANCE_PX);
          expect(otherColumnDrift).toBeLessThanOrEqual(TOLERANCE_PX);
          expect(await getScrollY(page)).toBe(scrollY);
        });
      });
    }
  });

  for (const { who, prepare } of [
    {
      who: "who asked the system for less motion",
      prepare: (page: Page) => page.emulateMedia({ reducedMotion: "reduce" }),
    },
    {
      who: "who stopped the motion on the site",
      prepare: (page: Page) =>
        page.addInitScript(
          (key) => window.localStorage.setItem(key, "true"),
          MOTION_PAUSE_STORAGE_KEY,
        ),
    },
  ]) {
    test(`Scenario: A user ${who} folds a ranking and opens a group`, async ({
      page,
    }) => {
      const ranking = getModule(page, RANKING_MODULE_TITLE);
      const axes = getModule(page, AXES_MODULE_TITLE);

      await test.step(`Given a user ${who} reads their result on a desktop`, async () => {
        await prepare(page);
        await openResult(page, SHORT_DESKTOP_VIEWPORT);
      });

      await test.step("When they unfold the ranking and fold it again from near the top of the window", async () => {
        await ranking.getByRole("button", { name: "Pokaż wszystkie" }).click();

        const control = ranking.getByRole("button", { name: "Pokaż mniej" });

        await placeInWindow(control, 120);

        const rows = await trackTops(
          page,
          [foldSelector(RANKING_MODULE_TITLE)],
          () => control.click(),
        );

        await test.step("Then nothing moves - the rows are gone at once - and the control stays where it was", async () => {
          expect(await countMoving(ranking)).toBe(0);
          expect(getDrifts(rows)[0]).toBeLessThanOrEqual(TOLERANCE_PX);
        });
      });

      await test.step(`When they open "${GROUP_NAMES[1]}"`, async () => {
        await axes
          .getByRole("button", { name: `Pokaż grupę: ${GROUP_NAMES[1]}` })
          .click();
      });

      await test.step("Then the open group is there at once, with nothing moving and nothing left of the list", async () => {
        expect(await countMoving(axes)).toBe(0);
        await expect(axes.locator("[inert]")).toHaveCount(0);
        await expect(
          axes.getByRole("button", {
            name: `Wróć do grup, zamknij grupę: ${GROUP_NAMES[1]}`,
          }),
        ).toBeVisible();
      });
    });
  }
});
