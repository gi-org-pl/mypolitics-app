import { renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SWIPE_DEMO_DELAY_MS, SWIPE_LEAVE_MS } from "@/constants/survey-swipe";
import type { SurveyQuestion } from "@/types/survey";
import { swipeDemoSeenFlag } from "@/utils/survey/swipe/swipeFlags";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { stubPointer } from "@/utils/vitest/stubPointer";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { createSwipeCard } from "@/utils/vitest/survey/swipe/createSwipeCard";
import { createSwipeQuestion } from "@/utils/vitest/survey/swipe/createSwipeQuestion";
import { dispatchTouch } from "@/utils/vitest/survey/swipe/dispatchTouch";

import { useAnswerSwipe } from "./useAnswerSwipe";

const first = createSwipeQuestion("first");
const second = createSwipeQuestion("second");
const survey = createSurvey({ questions: [first, second] });

const renderSwipe = (question: SurveyQuestion | undefined = first) => {
  const { card } = createSwipeCard();
  const lock = vi.fn();
  const onAnswer = vi.fn();
  const hook = renderHook(
    (props: { question?: SurveyQuestion }) =>
      useAnswerSwipe({ survey, lock, onAnswer, ...props }),
    { initialProps: { question } },
  );

  return { ...hook, card, lock, onAnswer };
};

const swipeRight = (card: HTMLElement) => {
  dispatchTouch(card, "touchstart", [{ x: 200, y: 250 }]);
  dispatchTouch(card, "touchmove", [{ x: 330, y: 250 }]);
  dispatchTouch(card, "touchend");
};

describe("useAnswerSwipe()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubPointer("coarse");
    mockResizeObserver();
    swipeDemoSeenFlag.set(true);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    document.body.replaceChildren();
  });

  it("locks the screen, and gives the answer when the card is gone", () => {
    const { card, lock, onAnswer } = renderSwipe();

    swipeRight(card);

    expect(lock).toHaveBeenCalledOnce();
    expect(onAnswer).not.toHaveBeenCalled();

    vi.advanceTimersByTime(SWIPE_LEAVE_MS + 50);
    expect(onAnswer).toHaveBeenCalledExactlyOnceWith("first-a2");
  });

  it("answers the question on the screen, not the one before", () => {
    const { card, rerender, onAnswer } = renderSwipe();

    rerender({ question: second });
    swipeRight(card);
    vi.advanceTimersByTime(SWIPE_LEAVE_MS + 50);

    expect(onAnswer).toHaveBeenCalledExactlyOnceWith("second-a2");
  });

  it("shows the way in a new browser", () => {
    swipeDemoSeenFlag.set(false);

    const { card, unmount } = renderSwipe();

    vi.advanceTimersByTime(SWIPE_DEMO_DELAY_MS + 100);
    expect(card.style.transform).not.toBe("");

    unmount();
    expect(card.style.transform).toBe("");
  });

  it("does not show the way to a person who has found it", () => {
    swipeDemoSeenFlag.set(false);

    const { card } = renderSwipe();

    swipeRight(card);

    expect(swipeDemoSeenFlag.get()).toBe(true);
  });

  it("answers by a swipe up too, and keeps the page still under it", () => {
    const { card, onAnswer, unmount } = renderSwipe();

    dispatchTouch(card, "touchstart", [{ x: 200, y: 350 }]);

    const move = dispatchTouch(card, "touchmove", [{ x: 200, y: 250 }]);

    dispatchTouch(card, "touchend");
    vi.advanceTimersByTime(SWIPE_LEAVE_MS + 50);

    expect(card.style.touchAction).toBe("pinch-zoom");
    expect(move.defaultPrevented).toBe(true);
    expect(onAnswer).toHaveBeenCalledOnce();

    unmount();
    expect(card.style.touchAction).toBe("");
  });

  it.each([
    [
      "a question without the four steps",
      createSurvey().questions[1],
      "coarse",
    ],
    ["a mouse", first, "fine"],
  ] as const)("does nothing with %s", (_, question, pointer) => {
    stubPointer(pointer);

    const { card, lock } = renderSwipe(question);

    swipeRight(card);

    expect(card.style.touchAction).toBeFalsy();
    expect(lock).not.toHaveBeenCalled();
  });
});
