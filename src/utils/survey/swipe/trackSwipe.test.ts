import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  SWIPE_ANSWER_OFFER,
  SWIPE_ONWARD_OFFER,
} from "@/constants/survey-swipe";
import type { SwipeHold, SwipeOffer, SwipePoint } from "@/types/survey-swipe";
import { createSwipeCard } from "@/utils/vitest/survey/swipe/createSwipeCard";
import { dispatchTouch } from "@/utils/vitest/survey/swipe/dispatchTouch";

import { holdPageScroll } from "./holdPageScroll";
import { trackSwipe } from "./trackSwipe";

vi.mock("./holdPageScroll");

const MIDDLE = { x: 200, y: 250 };
const LOW = { x: 200, y: 400 };

// A card whose motion only remembers where it was told to be.
const track = (offer: SwipeOffer = SWIPE_ANSWER_OFFER) => {
  const { card, surface } = createSwipeCard();
  let place: SwipePoint = { x: 0, y: 0 };
  const motion = {
    hold: vi.fn(() => false),
    isLeaving: vi.fn(() => false),
    getOffset: () => place,
    moveTo: vi.fn(({ offset }: SwipeHold) => {
      place = offset;
    }),
    springBack: vi.fn(),
    leave: vi.fn(),
    demonstrate: vi.fn(),
    dispose: vi.fn(),
  };
  const onGiven = vi.fn();
  const stop = trackSwipe(card, motion, offer, onGiven);

  return { card, surface, motion, onGiven, stop };
};

// Slowly, so that only the way counts: a move every 100 ms.
const drag = (card: HTMLElement, from: SwipePoint, ...ways: SwipePoint[]) => {
  dispatchTouch(card, "touchstart", [from], { time: 0 });

  const moves = ways.map(({ x, y }, index) =>
    dispatchTouch(card, "touchmove", [{ x: from.x + x, y: from.y + y }], {
      time: (index + 1) * 100,
    }),
  );
  const end = dispatchTouch(card, "touchend", [], {
    time: ways.length * 100 + 500,
  });

  return { moves, end };
};

describe("trackSwipe()", () => {
  const release = vi.fn();

  beforeEach(() => {
    vi.mocked(holdPageScroll).mockReturnValue({ isHeld: () => true, release });
    vi.stubGlobal("innerWidth", 400);
    vi.stubGlobal("innerHeight", 700);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
    document.body.replaceChildren();
  });

  it.each([
    ["right", { x: 120, y: 5 }],
    ["left", { x: -120, y: 5 }],
    ["up", { x: 5, y: -120 }],
    ["down", { x: 5, y: 120 }],
  ] as const)("gives the answer of a card dragged %s", (direction, way) => {
    const { card, onGiven, motion } = track();

    const { moves } = drag(card, MIDDLE, way);

    expect(onGiven).toHaveBeenCalledOnce();
    expect(onGiven.mock.calls[0][0]).toBe(direction);
    expect(motion.springBack).not.toHaveBeenCalled();
    expect(moves[0].defaultPrevented).toBe(true);
  });

  it("lets a card go back that has not gone far enough", () => {
    const { card, onGiven, motion } = track();

    drag(card, MIDDLE, { x: 60, y: 0 });

    expect(onGiven).not.toHaveBeenCalled();
    expect(motion.springBack).toHaveBeenCalledOnce();
  });

  it("gives the answer of a short flick", () => {
    const { card, onGiven } = track();

    dispatchTouch(card, "touchstart", [MIDDLE], { time: 0 });
    dispatchTouch(card, "touchmove", [{ x: 220, y: 250 }], { time: 16 });
    dispatchTouch(card, "touchmove", [{ x: 250, y: 250 }], { time: 32 });
    dispatchTouch(card, "touchend", [], { time: 40 });

    expect(onGiven).toHaveBeenCalledOnce();
  });

  it("keeps to the axis the finger has chosen, and leans by the half it holds", () => {
    const { card, motion } = track();

    drag(card, MIDDLE, { x: 48, y: 0 }, { x: 48, y: 100 });
    expect(motion.moveTo).toHaveBeenLastCalledWith({
      offset: { x: 40, y: 30 },
      axis: "x",
      lean: 1,
      finger: { x: 248, y: 350 },
      hasColor: true,
    });

    drag(card, LOW, { x: 48, y: 0 });
    expect(motion.moveTo).toHaveBeenLastCalledWith(
      expect.objectContaining({ lean: -1 }),
    );
  });

  it("leaves a press alone", () => {
    const { card, motion } = track();
    const { moves, end } = drag(card, MIDDLE, { x: 3, y: 2 });

    expect(motion.moveTo).not.toHaveBeenCalled();
    expect(moves[0].defaultPrevented).toBe(false);
    expect(end.defaultPrevented).toBe(false);
  });

  it("does not press an answer with the touch that stops a moving card", () => {
    const { card, motion } = track();

    motion.hold.mockReturnValue(true);

    expect(drag(card, MIDDLE).end.defaultPrevented).toBe(true);
    expect(motion.springBack).toHaveBeenCalledOnce();
  });

  it.each([10, 390])(
    "leaves the side of the screen to the back gesture: %i px",
    (x) => {
      const { card, motion } = track();

      drag(card, { x, y: 250 }, { x: 150, y: 0 });

      expect(motion.moveTo).not.toHaveBeenCalled();
    },
  );

  it("leaves a page that is zoomed in alone", () => {
    vi.stubGlobal("visualViewport", { scale: 2, height: 350 });

    const { card, motion } = track();

    drag(card, MIDDLE, { x: 150, y: 0 });

    expect(motion.moveTo).not.toHaveBeenCalled();
  });

  it("leaves a vertical drag to the page where the page scrolls", () => {
    vi.mocked(holdPageScroll).mockReturnValue({ isHeld: () => false, release });

    const { card, motion } = track();
    const { moves } = drag(card, MIDDLE, { x: 0, y: -50 }, { x: 0, y: -150 });

    expect(motion.moveTo).not.toHaveBeenCalled();
    expect(moves.some(({ defaultPrevented }) => defaultPrevented)).toBe(false);
  });

  it("leaves the finger to a scroll the browser has begun", () => {
    const { card, motion } = track();

    dispatchTouch(card, "touchstart", [MIDDLE]);
    dispatchTouch(card, "touchmove", [{ x: 260, y: 250 }], {
      cancelable: false,
    });

    expect(motion.moveTo).not.toHaveBeenCalled();
    expect(motion.springBack).toHaveBeenCalledOnce();
  });

  it("lets the card go when a second finger comes", () => {
    const { card, motion, onGiven } = track();

    dispatchTouch(card, "touchstart", [MIDDLE]);
    dispatchTouch(card, "touchmove", [{ x: 350, y: 250 }]);
    dispatchTouch(card, "touchstart", [{ x: 350, y: 250 }, LOW]);
    dispatchTouch(card, "touchstart", [{ x: 350, y: 250 }, LOW]);
    dispatchTouch(card, "touchmove", [{ x: 380, y: 250 }, LOW]);
    dispatchTouch(card, "touchend", [LOW]);

    expect(motion.springBack).toHaveBeenCalledOnce();
    expect(motion.moveTo).toHaveBeenCalledOnce();
    expect(onGiven).not.toHaveBeenCalled();
  });

  it("lets the card go when the browser takes the finger", () => {
    const { card, motion } = track();

    dispatchTouch(card, "touchstart", [MIDDLE]);
    dispatchTouch(card, "touchcancel");

    expect(motion.springBack).toHaveBeenCalledOnce();
  });

  it("starts from where the finger is when the next card has come", () => {
    const { card, surface, motion } = track();

    surface.dataset.locked = "true";
    dispatchTouch(card, "touchstart", [MIDDLE]);
    dispatchTouch(card, "touchmove", [{ x: 260, y: 250 }]);
    expect(motion.hold).not.toHaveBeenCalled();
    expect(motion.moveTo).not.toHaveBeenCalled();

    surface.dataset.locked = "false";
    dispatchTouch(card, "touchmove", [{ x: 288, y: 250 }]);
    expect(motion.moveTo.mock.calls[0][0].offset).toEqual({ x: 20, y: 0 });
  });

  it("follows no finger once it is stopped", () => {
    const { card, motion, stop } = track();

    stop();
    drag(card, MIDDLE, { x: 150, y: 0 });

    expect(motion.moveTo).not.toHaveBeenCalled();
    expect(release).toHaveBeenCalledOnce();
  });

  it("does not take hold of a card that flies away", () => {
    const { card, motion } = track();

    motion.isLeaving.mockReturnValue(true);
    drag(card, MIDDLE, { x: 150, y: 0 });

    expect(motion.moveTo).not.toHaveBeenCalled();
    expect(motion.springBack).not.toHaveBeenCalled();
  });

  describe("with a card that only goes on", () => {
    it("goes on to the right, and says that it has no colour", () => {
      const { card, motion, onGiven } = track(SWIPE_ONWARD_OFFER);

      drag(card, MIDDLE, { x: 120, y: 0 });

      expect(motion.moveTo).toHaveBeenLastCalledWith(
        expect.objectContaining({ hasColor: false }),
      );
      expect(onGiven).toHaveBeenCalledOnce();
      expect(onGiven.mock.calls[0][0]).toBe("right");
      expect(holdPageScroll).toHaveBeenCalledWith(card, false);
    });

    it("gives way a little to the left, and comes back however far", () => {
      const { card, motion, onGiven } = track(SWIPE_ONWARD_OFFER);

      drag(card, MIDDLE, { x: -108, y: 0 });
      expect(motion.moveTo.mock.lastCall?.[0].offset).toEqual({ x: -30, y: 0 });

      drag(card, { x: 370, y: 250 }, { x: -360, y: 0 });
      expect(onGiven).not.toHaveBeenCalled();
      expect(motion.springBack).toHaveBeenCalledTimes(2);
    });
  });
});
