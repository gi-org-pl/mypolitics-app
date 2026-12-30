import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  SWIPE_DIRECTIONS,
  SWIPE_LEAVE_MS,
  SWIPE_STILL_ATTRIBUTE,
  SWIPED_ATTRIBUTE,
} from "@/constants/survey-swipe";
import { SWIPE_GLOW_WAY } from "@/constants/survey-swipe-glow";
import type { SwipeMotion } from "@/types/survey-swipe";
import { swipeGlow } from "@/utils/survey/swipe-glow/swipeGlow";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";
import { createSwipeCard } from "@/utils/vitest/survey/swipe/createSwipeCard";

import { createSwipeMotion } from "./createSwipeMotion";

vi.mock("@/utils/survey/swipe-glow/swipeGlow", () => ({
  swipeGlow: {
    follow: vi.fn(),
    ebb: vi.fn(),
    showAll: vi.fn(),
    clear: vi.fn(),
  },
}));

// The card of the tests gives its answer after 72 px.
const THRESHOLD_PX = 72;
const FINGER = { x: 250, y: 300 };
const STILL = { x: 0, y: 0 };
const LONG_MS = 4000;

const root = document.documentElement;

const createCard = () => {
  const parts = createSwipeCard();

  return { ...parts, motion: createSwipeMotion(parts.card) };
};

const dragRight = (motion: SwipeMotion, way = THRESHOLD_PX) =>
  motion.moveTo({
    offset: { x: way, y: 0 },
    axis: "x",
    lean: 1,
    finger: FINGER,
    hasColor: true,
  });

const expectAtRest = (card: HTMLElement) => {
  expect(card.style.transform).toBe("");
  expect(card.style.opacity).toBe("");
  expect(card.style.willChange).toBe("");
  expect(card.style.zIndex).toBe("");
  expect(card).not.toHaveAttribute(SWIPED_ATTRIBUTE);
  expect(root.style.overflowX).toBe("");
};

describe("createSwipeMotion()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.clearAllMocks();
    document.body.replaceChildren();
    root.removeAttribute("style");
    root.removeAttribute(SWIPE_STILL_ATTRIBUTE);
  });

  describe("under a finger", () => {
    it("moves and leans with it, and pours the colour of its side", () => {
      const { card, motion, getAnswer } = createCard();

      dragRight(motion);

      expect(motion.getOffset()).toEqual({ x: THRESHOLD_PX, y: 0 });
      expect(card.style.transform).toContain("translate3d(72px, 0px, 0)");
      expect(card.style.transform).toContain("rotate(1.8deg)");
      expect(card.style.zIndex).toBe("1");
      expect(getAnswer("right")).toHaveAttribute("data-armed");
      expect(swipeGlow.follow).toHaveBeenLastCalledWith({
        direction: "right",
        strength: 1 / SWIPE_GLOW_WAY,
        point: FINGER,
        tilt: 0,
        isArmed: true,
      });
    });

    it("tells the colour how slanted the way is", () => {
      const { motion } = createCard();

      motion.moveTo({
        offset: { x: 60, y: -9 },
        axis: "x",
        lean: 1,
        finger: FINGER,
        hasColor: true,
      });

      expect(vi.mocked(swipeGlow.follow).mock.lastCall?.[0].tilt).toBeCloseTo(
        -0.5,
      );
    });

    it("pours no colour for a card that has none to give", () => {
      const { card, motion } = createCard();

      motion.moveTo({
        offset: { x: THRESHOLD_PX, y: 0 },
        axis: "x",
        lean: 1,
        finger: FINGER,
        hasColor: false,
      });
      motion.leave("right", STILL, vi.fn());
      vi.advanceTimersByTime(SWIPE_LEAVE_MS + 50);

      expect(card.style.transform).not.toBe("");
      expect(swipeGlow.follow).not.toHaveBeenCalled();
    });

    it("changes the answer when it crosses the middle", () => {
      const { motion, getAnswer } = createCard();

      dragRight(motion);
      dragRight(motion, -THRESHOLD_PX);

      expect(getAnswer("right")).not.toHaveAttribute("data-armed");
      expect(getAnswer("left")).toHaveAttribute("data-armed");
    });
  });

  describe("let go of", () => {
    it("springs back and leaves nothing behind", () => {
      const { card, motion } = createCard();

      dragRight(motion);
      motion.springBack({ x: 400, y: 0 });
      vi.advanceTimersByTime(50);

      expect(motion.getOffset().x).not.toBe(0);
      expect(swipeGlow.ebb).toHaveBeenCalled();

      vi.advanceTimersByTime(LONG_MS);

      expect(motion.getOffset()).toEqual(STILL);
      expectAtRest(card);
    });

    it("is stopped by a new touch, and tells that it was", () => {
      const { motion } = createCard();

      expect(motion.hold()).toBe(false);

      dragRight(motion);
      motion.springBack();
      vi.advanceTimersByTime(50);

      expect(motion.hold()).toBe(true);

      const { x } = motion.getOffset();

      vi.advanceTimersByTime(LONG_MS);
      expect(motion.getOffset().x).toBe(x);
    });
  });

  describe("given its answer", () => {
    it.each([
      ["right", { x: 72, y: 0 }],
      ["left", { x: -72, y: 0 }],
      ["up", { x: 0, y: -72 }],
      ["down", { x: 0, y: 72 }],
    ] as const)(
      "leaves the screen %s, and comes with the next question",
      (direction, offset) => {
        const { card, motion } = createCard();
        const axis = offset.x === 0 ? "y" : "x";
        let onScreen: string | undefined;

        motion.moveTo({
          offset,
          axis,
          lean: 1,
          finger: FINGER,
          hasColor: true,
        });
        motion.leave(direction, STILL, () => {
          onScreen = card.style.opacity;
          expect(card).toHaveAttribute(SWIPED_ATTRIBUTE);
          expect(card.style.transform).toBe("");
        });

        vi.advanceTimersByTime(SWIPE_LEAVE_MS / 2);
        expect(onScreen).toBeUndefined();
        expect(motion.isLeaving()).toBe(true);
        expect(
          motion.getOffset()[axis] * (offset[axis] > 0 ? 1 : -1),
        ).toBeGreaterThan(THRESHOLD_PX);

        vi.advanceTimersByTime(SWIPE_LEAVE_MS);
        expect(onScreen).toBe("0");
        expect(motion.isLeaving()).toBe(false);
        expect(card.style.transform).toContain("scale(");

        vi.advanceTimersByTime(LONG_MS);
        expectAtRest(card);
      },
    );

    it("is at rest at once when its place on the page is gone", () => {
      const { card, motion } = createCard();

      motion.leave("right", STILL, () => card.remove());
      vi.advanceTimersByTime(SWIPE_LEAVE_MS + 50);

      expectAtRest(card);
    });

    it("still arrives when the question it came from is gone", () => {
      const { card, motion } = createCard();

      motion.leave("right", STILL, () => motion.dispose());
      vi.advanceTimersByTime(SWIPE_LEAVE_MS + 50);

      expect(card.style.transform).toContain("scale(");
      vi.advanceTimersByTime(LONG_MS);
      expectAtRest(card);
    });
  });

  it("is put back when the question goes in the middle of a drag", () => {
    const { card, motion } = createCard();

    dragRight(motion);
    motion.dispose();

    expectAtRest(card);
  });

  describe("shown to a person for the first time", () => {
    it("goes to each side in turn, never as far as an answer", () => {
      const { card, motion } = createCard();

      motion.demonstrate();
      vi.advanceTimersByTime(LONG_MS * 2);

      const targets = vi
        .mocked(swipeGlow.follow)
        .mock.calls.map(([target]) => target);

      expect([...new Set(targets.map(({ direction }) => direction))]).toEqual(
        SWIPE_DIRECTIONS,
      );
      expect(targets.some(({ isArmed }) => isArmed)).toBe(false);
      expectAtRest(card);
    });

    it("is caught by a finger wherever it is", () => {
      const { motion } = createCard();

      motion.demonstrate();
      vi.advanceTimersByTime(20);

      expect(motion.hold()).toBe(true);
    });
  });

  describe("given reduced motion", () => {
    beforeEach(() => {
      stubReducedMotion(true);
    });

    it("follows the finger without leaning, and is back at once", () => {
      const { card, motion } = createCard();

      dragRight(motion);
      expect(card.style.transform).toContain("rotate(0deg)");

      motion.springBack({ x: 400, y: 0 });
      expectAtRest(card);
    });

    it("fades where it is", () => {
      const { card, motion } = createCard();
      const onGone = vi.fn();

      dragRight(motion);
      motion.leave("right", { x: 900, y: 0 }, onGone);
      vi.advanceTimersByTime(SWIPE_LEAVE_MS - 50);

      expect(motion.getOffset()).toEqual({ x: THRESHOLD_PX, y: 0 });
      expect(Number(card.style.opacity)).toBeLessThan(1);

      vi.advanceTimersByTime(LONG_MS);
      expect(onGone).toHaveBeenCalledOnce();
      expectAtRest(card);
    });

    it("shows the four sides as a picture, which a touch ends", () => {
      const { card, motion } = createCard();

      motion.demonstrate();

      expect(root).toHaveAttribute(SWIPE_STILL_ATTRIBUTE);
      expect(swipeGlow.showAll).toHaveBeenCalledOnce();
      expect(card.style.transform).toBe("");

      expect(motion.hold()).toBe(false);
      expect(root).not.toHaveAttribute(SWIPE_STILL_ATTRIBUTE);
      expect(swipeGlow.clear).toHaveBeenCalledOnce();
    });
  });
});
