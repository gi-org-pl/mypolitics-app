import { renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  SWIPE_ANSWER_OFFER,
  SWIPE_LEAVE_MS,
  SWIPE_ONWARD_OFFER,
  SWIPEABLE_ATTRIBUTE,
} from "@/constants/survey-swipe";
import type { SwipeOffer } from "@/types/survey-swipe";
import { swipeGlow } from "@/utils/survey/swipe-glow/swipeGlow";
import { scheduleSwipeDemo } from "@/utils/survey/swipe-motion/scheduleSwipeDemo";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { stubPointer } from "@/utils/vitest/stubPointer";
import { createSwipeCard } from "@/utils/vitest/survey/swipe/createSwipeCard";
import { dispatchTouch } from "@/utils/vitest/survey/swipe/dispatchTouch";

import { useCardSwipe } from "./useCardSwipe";

vi.mock("@/utils/survey/swipe-motion/scheduleSwipeDemo");

const renderSwipe = (initial?: SwipeOffer) => {
  const { card } = createSwipeCard();
  const onLeave = vi.fn();
  const onGone = vi.fn();
  const { rerender } = renderHook(
    ({ offer }: { offer?: SwipeOffer }) =>
      useCardSwipe({ offer, onLeave, onGone }),
    { initialProps: { offer: initial } },
  );

  return { rerender, card, onLeave, onGone };
};

const swipe = (card: HTMLElement, x: number) => {
  dispatchTouch(card, "touchstart", [{ x: 200, y: 250 }]);
  dispatchTouch(card, "touchmove", [{ x: 200 + x, y: 250 }]);
  dispatchTouch(card, "touchend");
};

describe("useCardSwipe()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubPointer("coarse");
    mockResizeObserver();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.clearAllMocks();
    document.body.replaceChildren();
  });

  it("says that the card leaves, and to which side it has gone", () => {
    const { card, onLeave, onGone } = renderSwipe(SWIPE_ANSWER_OFFER);

    swipe(card, -100);
    expect(onLeave).toHaveBeenCalledOnce();
    expect(onGone).not.toHaveBeenCalled();

    vi.advanceTimersByTime(SWIPE_LEAVE_MS + 50);
    expect(onGone).toHaveBeenCalledExactlyOnceWith("left");
  });

  it("goes on to the right only, without a colour or a demonstration", () => {
    const follow = vi.spyOn(swipeGlow, "follow");
    const { card, onGone } = renderSwipe(SWIPE_ONWARD_OFFER);

    swipe(card, -100);
    vi.advanceTimersByTime(3000);
    expect(onGone).not.toHaveBeenCalled();
    expect(card.style.transform).toBe("");

    swipe(card, 100);
    vi.advanceTimersByTime(SWIPE_LEAVE_MS + 50);
    expect(onGone).toHaveBeenCalledExactlyOnceWith("right");
    expect(follow).not.toHaveBeenCalled();
    expect(scheduleSwipeDemo).not.toHaveBeenCalled();
  });

  it("marks the card only while it can be swiped", () => {
    const { card, rerender, onLeave } = renderSwipe(SWIPE_ONWARD_OFFER);

    expect(card).toHaveAttribute(SWIPEABLE_ATTRIBUTE);

    rerender({ offer: undefined });
    swipe(card, 100);

    expect(card).not.toHaveAttribute(SWIPEABLE_ATTRIBUTE);
    expect(card.style.touchAction).toBe("");
    expect(onLeave).not.toHaveBeenCalled();
  });
});
