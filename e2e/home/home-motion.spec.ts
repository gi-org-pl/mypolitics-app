import { expect, type Page, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";

startWithDecidedConsent();

const PAGES = ["/", "/quizzes"];
const STOP = "Zatrzymaj ruch";
const RESUME = "Wznów ruch";
const EDITOR_SECTION = "Zrób własny quiz";
// One run of the editor's drag and drop, and a step of the clock short
// enough to see each of its frames.
const EDITOR_LOOP_MS = 4500;
const CLOCK_STEP_MS = 100;
// Longer than the longest wait of a row (9 s) and than a featured beat.
const WATCH_MS = 20_000;
const WIDE_WINDOW = { width: 1280, height: 900 };
const NARROW_WINDOW = { width: 360, height: 740 };

// What the rows show - of the cards, of the phone rows' thumbnails and of
// the featured pictures: the orientations of every row and whether it is
// moving or lit. The orientations are told apart by their colours: a
// picture that fails to load leaves its disc, so it changes nothing here.
// Equal snapshots mean nothing moved.
const snapshotRows = (page: Page) =>
  page
    .locator(
      "[data-testid='quiz-orientation-track'], [data-testid='quiz-thumbnail-track'], [data-testid='quiz-card-featured-track']",
    )
    .evaluateAll((tracks) =>
      tracks.map(
        (track) =>
          `${track.className}|${track.closest("[data-lit]")?.getAttribute("data-lit") ?? ""}|${Array.from(
            track.querySelectorAll("[data-testid='orientation-avatar']"),
            (avatar) => avatar.getAttribute("style"),
          ).join(",")}`,
      ),
    );

// Opens a page with Playwright's clock in charge of time, and waits until
// the app has taken over the prerendered lists (they hold a row and a tile
// per quiz until then).
const openWithClock = async (page: Page, path: string) => {
  await page.clock.install();
  await openPage(page, path);
  await expect(page.locator("[data-prehydration]")).toHaveCount(0);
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

        const before = await snapshotRows(page);

        await test.step("When time passes", async () => {
          await page.clock.runFor(WATCH_MS);
        });

        await test.step("Then no row has moved and there is no button to stop the movement", async () => {
          expect(before.length).toBeGreaterThan(0);
          expect(await snapshotRows(page)).toEqual(before);
          await expect(page.getByRole("button", { name: STOP })).toHaveCount(0);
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
      const before = await snapshotRows(page);

      await page.clock.runFor(WATCH_MS);
      expect(await snapshotRows(page)).not.toEqual(before);
    });

    await test.step(`When they press "${STOP}" by the featured quizzes`, async () => {
      await page
        .getByRole("region", { name: "Wyróżnione" })
        .getByRole("button", { name: STOP })
        .click();
      // A movement that had started ends where it was going.
      await page.clock.runFor(1000);
    });

    await test.step("Then nothing moves any more, and both buttons offer to start it again", async () => {
      const before = await snapshotRows(page);

      await page.clock.runFor(WATCH_MS);
      expect(await snapshotRows(page)).toEqual(before);
      await expect(page.getByRole("button", { name: RESUME })).toHaveCount(2);
    });

    await test.step("And the editor's drag and drop stands still too", async () => {
      const editor = page.getByRole("region", { name: EDITOR_SECTION });
      const illustration = editor.getByTestId("home-editor-illustration");

      // The illustration is drawn once its section comes near the window.
      await editor.scrollIntoViewIfNeeded();
      await expect(illustration).toBeVisible();

      // Every frame of one whole run of its loop would show up.
      const frames = new Set<string | null>();

      for (let time = 0; time <= EDITOR_LOOP_MS; time += CLOCK_STEP_MS) {
        await page.clock.runFor(CLOCK_STEP_MS);
        frames.add(await illustration.getAttribute("data-frame"));
      }
      expect(frames.size).toBe(1);
    });

    await test.step("When they open the list of all quizzes", async () => {
      await openPage(page, "/quizzes");
      await expect(page.locator("[data-prehydration]")).toHaveCount(0);
    });

    await test.step("Then the movement is still stopped there", async () => {
      const before = await snapshotRows(page);

      await page.clock.runFor(WATCH_MS);
      expect(await snapshotRows(page)).toEqual(before);
      await expect(page.getByRole("button", { name: RESUME })).toBeVisible();
    });
  });
});
