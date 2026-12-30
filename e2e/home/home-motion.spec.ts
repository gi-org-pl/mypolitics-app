import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";

startWithDecidedConsent();

const PAGES = ["/", "/quizzes"];
const STOP = "Zatrzymaj ruch";
const RESUME = "Wznów ruch";
const EDITOR_SECTION = "Zrób własny quiz";
// The last step of an example's story: the group in the result, and the
// report.
const EDITOR_LAST_STEP = "3";
// The page's clock goes on by a second at a time. A row that comes on screen
// starts only once the browser has reported it and the app has drawn it, which
// takes real time: a clock that jumps far ahead at once is past the watch
// before the row starts. Together the steps are longer than the longest wait
// of a row (9 s) and than a featured beat, with room for a slow start.
const WATCH_STEP_MS = 1000;
const WATCH_STEPS = 40;
const WIDE_WINDOW = { width: 1280, height: 900 };
const NARROW_WINDOW = { width: 360, height: 740 };

const getRows = (page: Page) =>
  page.locator(
    "[data-testid='quiz-orientation-track'], [data-testid='quiz-thumbnail-track'], [data-testid='quiz-card-featured-track']",
  );

// What the rows show - of the cards, of the phone rows' thumbnails and of
// the featured pictures: the orientations of every row and whether it is
// moving. The orientations are told apart by their colours: a
// picture that fails to load leaves its disc, so it changes nothing here.
// Equal snapshots mean nothing moved.
const snapshotRows = (page: Page) =>
  getRows(page).evaluateAll((tracks) =>
    tracks.map(
      (track) =>
        `${track.className}|${Array.from(
          track.querySelectorAll("[data-testid='orientation-avatar']"),
          (avatar) => avatar.getAttribute("style"),
        ).join(",")}`,
    ),
  );

// Brings a row on screen and takes the mouse away. Rows rest while they are
// off screen or pointed at, whatever the state of movement, and a press on
// the button in the footer leaves the page scrolled to its end.
const showRows = async (page: Page) => {
  const row = getRows(page).filter({ visible: true }).first();

  await page.mouse.move(0, 0);
  await row.scrollIntoViewIfNeeded();
  await expect(row).toBeInViewport();
};

// Opens a page with Playwright's clock in charge of time, and waits until
// the app has taken over the prerendered lists (they hold a row and a tile
// per quiz until then).
const openWithClock = async (page: Page, path: string) => {
  await page.clock.install();
  await openPage(page, path);
  await expect(page.locator("[data-prehydration]")).toHaveCount(0);
};

// The one button that stops and resumes the movement, in the footer.
const getMotionButton = (page: Page, name: string) =>
  page.getByRole("contentinfo").getByRole("button", { name });

const watch = async (page: Page) => {
  for (let step = 0; step < WATCH_STEPS; step += 1) {
    await page.clock.runFor(WATCH_STEP_MS);
  }
};

const expectNothingMoves = async (page: Page) => {
  await showRows(page);

  const before = await snapshotRows(page);

  expect(before.length).toBeGreaterThan(0);
  await watch(page);
  expect(await snapshotRows(page)).toEqual(before);
};

const expectMovement = async (page: Page) => {
  await showRows(page);

  const before = await snapshotRows(page);

  await expect
    .poll(
      async () => {
        await page.clock.runFor(WATCH_STEP_MS);

        return snapshotRows(page);
      },
      { intervals: [50] },
    )
    .not.toEqual(before);
};

test.describe("Feature: Movement on the home page and the list of quizzes", () => {
  for (const window of [NARROW_WINDOW, WIDE_WINDOW]) {
    for (const path of PAGES) {
      test(`Scenario: A visitor who prefers reduced motion sees nothing move on ${path} (${window.width} px)`, async ({
        page,
      }) => {
        await test.step(`Given a user who asked for less movement opens ${path}`, async () => {
          await page.emulateMedia({ reducedMotion: "reduce" });
          await page.setViewportSize(window);
          await openWithClock(page, path);
        });

        await test.step("Then no row moves as time passes, and the footer offers to start the movement", async () => {
          await expectNothingMoves(page);
          await expect(page.getByRole("button", { name: STOP })).toHaveCount(0);
          await expect(getMotionButton(page, RESUME)).toBeVisible();
        });
      });
    }
  }

  test("Scenario: A visitor stops the movement and it stays stopped", async ({
    page,
  }) => {
    await test.step("Given a user opens the home page", async () => {
      await page.setViewportSize(WIDE_WINDOW);
      await openWithClock(page, "/");
    });

    await test.step("Then the rows move by themselves", async () => {
      await expectMovement(page);
    });

    await test.step(`When they press "${STOP}" in the footer`, async () => {
      await getMotionButton(page, STOP).click();
      // A movement that had started ends where it was going.
      await page.clock.runFor(1000);
    });

    await test.step("Then nothing moves any more, and the one button offers to start it again", async () => {
      await expectNothingMoves(page);
      await expect(page.getByRole("button", { name: STOP })).toHaveCount(0);
      await expect(page.getByRole("button", { name: RESUME })).toHaveCount(1);
    });

    await test.step("And the editor's first example stands complete and no other one comes", async () => {
      const editor = page.getByRole("region", { name: EDITOR_SECTION });
      const example = editor.getByTestId("home-editor-example");

      // The example is drawn once its section comes near the window.
      await editor.scrollIntoViewIfNeeded();
      await expect(example).toHaveAttribute("data-step", EDITOR_LAST_STEP);
      await watch(page);
      await expect(example).toHaveAttribute("data-step", EDITOR_LAST_STEP);
      await expect(
        editor.getByRole("tab", { name: "Gmina", selected: true }),
      ).toBeVisible();
    });

    await test.step("When they open the list of all quizzes", async () => {
      await openPage(page, "/quizzes");
      await expect(page.locator("[data-prehydration]")).toHaveCount(0);
    });

    await test.step("Then the movement is still stopped there", async () => {
      await expectNothingMoves(page);
      await expect(getMotionButton(page, RESUME)).toBeVisible();
    });
  });

  test("Scenario: A visitor who prefers reduced motion turns the movement on for this site", async ({
    page,
  }) => {
    await test.step("Given a user who asked for less movement opens the home page", async () => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize(WIDE_WINDOW);
      await openWithClock(page, "/");
    });

    await test.step(`When they press "${RESUME}" in the footer`, async () => {
      await getMotionButton(page, RESUME).click();
    });

    await test.step("Then the rows move, for the scripts and for the stylesheet", async () => {
      await expect(page.locator("html")).toHaveAttribute("data-motion", "on");
      await expectMovement(page);
    });

    await test.step("And they move on the next page too", async () => {
      await openPage(page, "/quizzes");
      await expect(page.locator("[data-prehydration]")).toHaveCount(0);
      await expect(getMotionButton(page, STOP)).toBeVisible();
      await expectMovement(page);
    });
  });

  test("Scenario: The setting of the browser changes while the page is open", async ({
    page,
  }) => {
    await test.step("Given a user opens the home page and sees it move", async () => {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.setViewportSize(WIDE_WINDOW);
      await openWithClock(page, "/");
      await expectMovement(page);
    });

    await test.step("When they ask their system for less movement", async () => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await expect(getMotionButton(page, RESUME)).toBeVisible();
      // A movement that had started ends where it was going.
      await page.clock.runFor(1000);
    });

    await test.step("Then nothing moves any more", async () => {
      await expectNothingMoves(page);
    });

    await test.step(`When they press "${RESUME}" and the setting changes there and back`, async () => {
      await getMotionButton(page, RESUME).click();
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.emulateMedia({ reducedMotion: "reduce" });
    });

    await test.step("Then their own choice counts, and the rows move", async () => {
      await expect(getMotionButton(page, STOP)).toBeVisible();
      await expectMovement(page);
    });
  });

  test("Scenario: The choice made in one tab reaches the other", async ({
    context,
    page,
  }) => {
    const other = await context.newPage();

    await test.step("Given a user has the site open in two tabs", async () => {
      await openPage(page, "/");
      await openPage(other, "/quizzes");
      await expect(getMotionButton(other, STOP)).toBeVisible();
    });

    await test.step(`When they press "${STOP}" in one`, async () => {
      await getMotionButton(page, STOP).click();
    });

    await test.step("Then the movement is stopped in the other", async () => {
      await expect(getMotionButton(other, RESUME)).toBeVisible();
      await expect(other.locator("html")).toHaveAttribute("data-motion", "off");
    });
  });

  test("Scenario: The page knows before its app loads that nothing may move", async ({
    page,
  }) => {
    await test.step("Given a user who asked for less movement, and an app that never arrives", async () => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.route("**/*.js", (route) => route.abort());
    });

    await test.step("When they open the home page", async () => {
      await page.goto("/");
    });

    await test.step("Then the prerendered page is marked as still", async () => {
      await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
    });
  });
});
