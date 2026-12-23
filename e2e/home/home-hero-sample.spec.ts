import { expect, type Page, test } from "@playwright/test";

import { mockAuthApi } from "../account/mockAuthApi";
import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { HAPPY_PATH_WINDOWS, LAPTOP_WINDOW } from "../layout/windows";

startWithDecidedConsent();

// The example result in the hero of the home page: one identity of the
// identity quiz after another, in a random order and with a random
// confidence, the old one sliding out to the left as the new one slides in
// from the right.

const SAMPLE_RESULT = "Przykładowy wynik";
const FIRST_IDENTITY = "Zielony postępowiec";
const FIRST_CONFIDENCE = "87%";
// The height of a line of a name, in px.
const NAME_LINE_HEIGHT = 26;
// How long an example stays, and how long the old one takes to slide away.
const STEP_MS = 4000;
const SLIDE_MS = 450;
// The confidences an example can have after the first.
const MIN_CONFIDENCE = 62;
const MAX_CONFIDENCE = 96;
// The identities of the quiz: a whole round of them and one more (on a
// phone, where only the names as tall as the first one come, several
// rounds).
const IDENTITY_COUNT = 15;
// Longer than several beats.
const WATCH_MS = 20_000;
// The messages React writes to the console when the HTML of the server and
// the first render in the browser differ (see ../seo/prerender.spec.ts).
const HYDRATION_ERROR =
  /hydrat|did not match|server rendered HTML|Text content does not match|Minified React error #(418|423|425)/i;

// The browser's own lines about responses rather than the page: a request
// that failed (the signed-out visitor's 401 from the account API is the app
// working as it should), and Firefox refusing a cookie that an image host
// sets for a domain other than its own (the `__cf_bm` cookie of the hosts of
// the quizzes' images, on any page that shows them).
const BROWSER_NOTICE =
  /^Failed to load resource|Cookie “[^”]+” has been rejected for invalid domain/;

// What the page reported as an error, the browser's lines about responses
// aside.
const collectErrors = (page: Page) => {
  const errors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error" && !BROWSER_NOTICE.test(message.text())) {
      errors.push(message.text());
    }
  });
  page.on("pageerror", (error) => errors.push(error.message));

  return errors;
};

const getSample = (page: Page) =>
  page.getByRole("main").getByRole("figure", { name: SAMPLE_RESULT });

// What the card draws now: the name and the confidence of the example that
// stays, the height of that name and the card's height.
const readSample = async (page: Page) => {
  const sample = getSample(page);
  const box = await sample.boundingBox();
  const name = sample.getByTestId("home-hero-sample-name");

  return {
    names: await name.allTextContents(),
    nameHeight: (await name.last().boundingBox())?.height ?? 0,
    confidence: Number.parseInt(
      (await sample
        .getByTestId("home-hero-sample-bar")
        .last()
        .evaluate((bar) => (bar as HTMLElement).style.width)) || "",
      10,
    ),
    height: box?.height ?? 0,
  };
};

// Lets the example named `previous` stay for its beat, waits until the app
// has drawn the next one sliding in - another identity, so one that followed
// itself fails here - and then lets the old one slide away. The app draws
// after the clock has moved on, at its own pace in each browser, so each
// wait is on what the card shows, never on the time alone.
const nextExample = async (page: Page, previous: string) => {
  const names = getSample(page).getByTestId("home-hero-sample-name");

  await page.clock.runFor(STEP_MS);
  await expect(names.last()).not.toHaveText(previous);
  await page.clock.runFor(SLIDE_MS);
  await expect(names).toHaveCount(1);
};

// Opens the home page with Playwright's clock in charge of time, once the
// app has taken over the prerendered page.
const openWithClock = async (page: Page) => {
  await page.clock.install();
  await openPage(page, "/");
  await expect(page.locator("[data-prehydration]")).toHaveCount(0);
};

test.describe("Feature: The example result in the hero of the home page", () => {
  for (const window of HAPPY_PATH_WINDOWS) {
    test(`Scenario: The example gives way to other identities of the quiz (${window.label})`, async ({
      page,
    }) => {
      const errors = collectErrors(page);

      await test.step("Given a user opens the home page", async () => {
        // The header asks who is signed in; the test answers for the API.
        await mockAuthApi(page);
        await page.setViewportSize(window.size);
        await openWithClock(page);
      });

      const first = await readSample(page);

      await test.step(`Then the hero shows "${FIRST_IDENTITY}" at ${FIRST_CONFIDENCE} as an example`, async () => {
        await expect(getSample(page)).toBeVisible();
        expect(first.names).toEqual([FIRST_IDENTITY]);
        expect(first.confidence).toBe(87);
      });

      await test.step("When the example has stayed for its beat", async () => {
        await nextExample(page, FIRST_IDENTITY);
      });

      await test.step("Then another identity has taken its place, with a confidence within the range", async () => {
        const next = await readSample(page);

        expect(next.names[0]).not.toBe(FIRST_IDENTITY);
        await expect(
          getSample(page).getByTestId("home-hero-sample-name"),
        ).toBeVisible();
        expect(next.confidence).toBeGreaterThanOrEqual(MIN_CONFIDENCE);
        expect(next.confidence).toBeLessThanOrEqual(MAX_CONFIDENCE);
      });

      await test.step("And over a whole round no identity follows itself, and only names that fit the card come, so it keeps its height", async () => {
        let previous = await readSample(page);

        for (let change = 0; change < IDENTITY_COUNT; change += 1) {
          await nextExample(page, previous.names[0] ?? "");

          const next = await readSample(page);

          expect(next.names[0]).not.toBe(previous.names[0]);
          expect(next.nameHeight).toBeLessThanOrEqual(first.nameHeight + 1);
          expect(next.height).toBe(first.height);
          previous = next;
        }
      });

      await test.step("And no error was reported, the hydration of the page included", async () => {
        expect(errors.filter((error) => HYDRATION_ERROR.test(error))).toEqual(
          [],
        );
        expect(errors).toEqual([]);
      });
    });
  }

  test.describe("on the narrowest phone", () => {
    // Beside a scrollbar that takes room the page is narrower than the window;
    // a phone gives it the whole width. Firefox has no mobile emulation.
    test.skip(
      ({ browserName }) => browserName !== "chromium",
      "the width of a phone needs mobile emulation",
    );
    test.use({ hasTouch: true, isMobile: true });

    test("Scenario: The example fits its card", async ({ page }) => {
      await test.step("Given a user opens the home page on a phone 320 px wide", async () => {
        await page.setViewportSize({ width: 320, height: 740 });
        await openWithClock(page);
      });

      await test.step(`Then "${FIRST_IDENTITY}" breaks between its words and ${FIRST_CONFIDENCE} is within the card`, async () => {
        const sample = getSample(page);
        const card = await sample.boundingBox();
        const confidence = await sample
          .getByText(FIRST_CONFIDENCE, { exact: true })
          .boundingBox();

        expect((await readSample(page)).nameHeight).toBeLessThanOrEqual(
          NAME_LINE_HEIGHT * 2 + 1,
        );
        expect(
          (confidence?.x ?? Number.POSITIVE_INFINITY) +
            (confidence?.width ?? 0),
        ).toBeLessThanOrEqual((card?.x ?? 0) + (card?.width ?? 0));
      });
    });
  });

  test("Scenario: A visitor who prefers reduced motion sees one example, still", async ({
    page,
  }) => {
    await test.step("Given a user who asked for less movement opens the home page", async () => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize(LAPTOP_WINDOW.size);
      await openWithClock(page);
    });

    await test.step("When time passes", async () => {
      await page.clock.runFor(WATCH_MS);
    });

    await test.step(`Then the example is still "${FIRST_IDENTITY}" at ${FIRST_CONFIDENCE}`, async () => {
      const sample = await readSample(page);

      expect(sample.names).toEqual([FIRST_IDENTITY]);
      expect(sample.confidence).toBe(87);
    });
  });
});
