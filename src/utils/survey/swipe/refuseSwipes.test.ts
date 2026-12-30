import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SWIPEABLE_ATTRIBUTE } from "@/constants/survey-swipe";
import type { SwipePoint } from "@/types/survey-swipe";
import { createSwipeCard } from "@/utils/vitest/survey/swipe/createSwipeCard";
import { dispatchTouch } from "@/utils/vitest/survey/swipe/dispatchTouch";

import { refuseSwipes } from "./refuseSwipes";
import { shakeCard } from "./shakeCard";

vi.mock("./shakeCard");

const MIDDLE = { x: 200, y: 250 };

const drag = (
  element: Element,
  ways: readonly SwipePoint[],
  from: SwipePoint = MIDDLE,
) => {
  dispatchTouch(element, "touchstart", [from]);

  const moves = ways.map(({ x, y }) =>
    dispatchTouch(element, "touchmove", [{ x: from.x + x, y: from.y + y }]),
  );

  dispatchTouch(element, "touchend");

  return moves;
};

describe("refuseSwipes()", () => {
  let card: HTMLElement;
  let surface: HTMLElement;
  let stop: () => void;

  beforeEach(() => {
    vi.stubGlobal("innerWidth", 400);
    ({ card, surface } = createSwipeCard());
    stop = refuseSwipes(card);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.clearAllMocks();
    document.body.replaceChildren();
  });

  it.each([
    [80, 1],
    [-80, -1],
  ])("shakes the card once for a finger that goes %i px", (x, side) => {
    const moves = drag(card, [
      { x: x / 4, y: 3 },
      { x, y: 10 },
      { x: x * 1.5, y: 10 },
    ]);

    expect(shakeCard).toHaveBeenCalledExactlyOnceWith(card, side);
    expect(moves.some(({ defaultPrevented }) => defaultPrevented)).toBe(false);
  });

  it.each([
    ["a press", [{ x: 3, y: 2 }]],
    ["a short way", [{ x: 30, y: 0 }]],
    ["a scroll", [{ x: 4, y: -200 }]],
    ["a slanted way", [{ x: 60, y: 39 }]],
    [
      "a scroll that then goes to the side",
      [
        { x: 0, y: -60 },
        { x: 200, y: -60 },
      ],
    ],
  ])("does not shake for %s", (_, ways) => {
    drag(card, ways);

    expect(shakeCard).not.toHaveBeenCalled();
  });

  it("does not shake a card that can be swiped", () => {
    card.setAttribute(SWIPEABLE_ATTRIBUTE, "");
    drag(card, [{ x: 100, y: 0 }]);

    expect(shakeCard).not.toHaveBeenCalled();
  });

  it("does not shake for a slider that is moved", () => {
    const slider = card.appendChild(document.createElement("input"));

    slider.type = "range";
    drag(slider, [{ x: 100, y: 0 }]);

    expect(shakeCard).not.toHaveBeenCalled();
  });

  it("does not shake while the content changes", () => {
    surface.dataset.locked = "true";
    drag(card, [{ x: 100, y: 0 }]);

    expect(shakeCard).not.toHaveBeenCalled();
  });

  it("does not shake for a selection of text", () => {
    vi.spyOn(window, "getSelection").mockReturnValue({
      isCollapsed: false,
    } as Selection);
    drag(card, [{ x: 100, y: 0 }]);

    expect(shakeCard).not.toHaveBeenCalled();
  });

  it("does not shake for the back gesture", () => {
    drag(card, [{ x: 150, y: 0 }], { x: 10, y: 250 });

    expect(shakeCard).not.toHaveBeenCalled();
  });

  it("does not shake for two fingers, or on a page that is zoomed in", () => {
    const second = { x: 100, y: 250 };

    dispatchTouch(card, "touchstart", [MIDDLE, second]);
    dispatchTouch(card, "touchmove", [{ x: 300, y: 250 }, second]);
    dispatchTouch(card, "touchend");

    vi.stubGlobal("visualViewport", { scale: 2 });
    drag(card, [{ x: 100, y: 0 }]);

    expect(shakeCard).not.toHaveBeenCalled();
  });

  it("watches no more once it is stopped", () => {
    stop();
    drag(card, [{ x: 100, y: 0 }]);

    expect(shakeCard).not.toHaveBeenCalled();
  });
});
