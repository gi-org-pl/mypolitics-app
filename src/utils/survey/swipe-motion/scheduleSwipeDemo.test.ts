import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SWIPE_DEMO_DELAY_MS } from "@/constants/survey-swipe";
import type { SwipeMotion } from "@/types/survey-swipe";
import { swipeDemoSeenFlag } from "@/utils/survey/swipe/swipeFlags";
import { createSwipeCard } from "@/utils/vitest/survey/swipe/createSwipeCard";
import { dispatchTouch } from "@/utils/vitest/survey/swipe/dispatchTouch";

import { scheduleSwipeDemo } from "./scheduleSwipeDemo";

const schedule = () => {
  const { card } = createSwipeCard();
  const motion = {
    demonstrate: vi.fn(),
    springBack: vi.fn(),
  } as unknown as SwipeMotion;
  const cancel = scheduleSwipeDemo(card, motion);

  return { card, motion, cancel };
};

const wait = () => vi.advanceTimersByTime(SWIPE_DEMO_DELAY_MS);

describe("scheduleSwipeDemo()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    swipeDemoSeenFlag.set(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    document.body.replaceChildren();
  });

  it("shows the way once in a browser, a moment after the question", () => {
    const { motion, cancel } = schedule();

    expect(motion.demonstrate).not.toHaveBeenCalled();
    wait();
    expect(motion.demonstrate).toHaveBeenCalledOnce();
    cancel();

    const { motion: nextMotion } = schedule();

    wait();
    expect(nextMotion.demonstrate).not.toHaveBeenCalled();
  });

  it("ends with the first touch of the page", () => {
    const { motion, cancel } = schedule();

    wait();
    dispatchTouch(document.body, "touchstart", [{ x: 1, y: 1 }]);
    dispatchTouch(document.body, "touchstart", [{ x: 1, y: 1 }]);

    expect(motion.springBack).toHaveBeenCalledOnce();
    cancel();
  });

  it("waits for a dialog to close", () => {
    const { motion, cancel } = schedule();
    const dialog = document.createElement("div");

    dialog.setAttribute("role", "dialog");
    document.body.append(dialog);
    wait();
    expect(motion.demonstrate).not.toHaveBeenCalled();

    dialog.remove();
    wait();
    expect(motion.demonstrate).toHaveBeenCalledOnce();
    cancel();
  });

  it("waits for a finger already down, and for an answer to be acknowledged", () => {
    const { card, motion, cancel } = schedule();
    const frame = card.appendChild(document.createElement("div"));

    dispatchTouch(document.body, "touchstart", [{ x: 1, y: 1 }]);
    wait();
    dispatchTouch(document.body, "touchend");
    frame.dataset.locked = "true";
    wait();
    expect(motion.demonstrate).not.toHaveBeenCalled();
    expect(motion.springBack).not.toHaveBeenCalled();

    frame.dataset.locked = "false";
    wait();
    expect(motion.demonstrate).toHaveBeenCalledOnce();
    cancel();
  });

  it("waits for the page to be looked at", () => {
    const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(true);
    const { motion, cancel } = schedule();

    wait();
    expect(motion.demonstrate).not.toHaveBeenCalled();

    hidden.mockReturnValue(false);
    wait();
    expect(motion.demonstrate).toHaveBeenCalledOnce();
    cancel();
  });

  it("is called off with the question", () => {
    const { motion, cancel } = schedule();

    cancel();
    wait();

    expect(motion.demonstrate).not.toHaveBeenCalled();
  });
});
