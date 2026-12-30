import { expect, type Page, test } from "@playwright/test";

import { SWIPE_DEMO_SEEN_STORAGE_KEY } from "../../src/constants/storage";
import {
  SWIPE_CARD_ATTRIBUTE,
  SWIPE_MEDIA_QUERY,
} from "../../src/constants/survey-swipe";
import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { mockSurveyApi } from "./mockSurveyApi";
import { PROJECT_ID, QUESTIONS } from "./survey.fixture";
import { swipeSurveyFixture } from "./survey-swipe.fixture";

startWithDecidedConsent();

test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

const QUIZ_PATH = "/surveys/qt-2025";
const [FIRST_QUESTION, SECOND_QUESTION] = QUESTIONS;

// Not every engine of the tests says it is on a phone, so the page is told
// that its pointer is a finger. The demonstration of a new browser is over.
const startOnPhone = (page: Page) =>
  page.addInitScript(
    ([pointer, seenKey]) => {
      const matchMedia = window.matchMedia.bind(window);

      window.matchMedia = (query) =>
        query === pointer
          ? Object.defineProperty(matchMedia(query), "matches", { value: true })
          : matchMedia(query);
      localStorage.setItem(seenKey, "true");
    },
    [SWIPE_MEDIA_QUERY, SWIPE_DEMO_SEEN_STORAGE_KEY],
  );

const getAnswers = (page: Page, question: (typeof QUESTIONS)[number]) =>
  page.getByRole("group", { name: question.text });

const readSession = (page: Page) =>
  page.evaluate(
    (key) => localStorage.getItem(key),
    `mypolitics:survey-session:${PROJECT_ID}`,
  );

// A finger drags the card to the right and lets it go. The touches are plain
// events, which every engine of the tests takes the same.
const swipeRight = (page: Page) =>
  page.locator(`[${SWIPE_CARD_ATTRIBUTE}]`).evaluate(async (card) => {
    const touch = (type: string, x?: number) => {
      const event = new Event(type, { bubbles: true, cancelable: true });

      Object.defineProperty(event, "touches", {
        value: x === undefined ? [] : [{ clientX: x, clientY: 300 }],
      });
      card.dispatchEvent(event);
    };

    touch("touchstart", 150);
    for (let x = 160; x <= 300; x += 10) {
      await new Promise(requestAnimationFrame);
      touch("touchmove", x);
    }
    touch("touchend");
  });

test.describe("Feature: Answering by swiping", () => {
  test("Scenario: A taker on a phone swipes the card to the right and agrees", async ({
    page,
  }) => {
    await test.step("Given a taker is on the first question on a phone", async () => {
      await startOnPhone(page);
      await mockSurveyApi(page, swipeSurveyFixture);
      await openPage(page, QUIZ_PATH);
      await expect(getAnswers(page, FIRST_QUESTION)).toBeVisible();
    });

    await test.step("When they swipe the card to the right", async () => {
      await swipeRight(page);
    });

    await test.step("Then the milder yes is kept, and they are on the second question", async () => {
      await expect(getAnswers(page, SECOND_QUESTION)).toBeVisible();
      await expect(getAnswers(page, FIRST_QUESTION)).toHaveCount(0);
      await expect
        .poll(() => readSession(page))
        .toContain(FIRST_QUESTION.possibleAnswers[1].id);
    });
  });
});
