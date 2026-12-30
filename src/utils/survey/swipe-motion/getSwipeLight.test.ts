import { describe, expect, it } from "vitest";

import { SWIPE_CARD_REST } from "@/utils/vitest/survey/swipe/createSwipeCard";
import { createSwipeFrame } from "@/utils/vitest/survey/swipe/createSwipeFrame";

import { getSwipeLight } from "./getSwipeLight";

describe("getSwipeLight()", () => {
  it.each([
    ["right", { x: 100, y: 50 }],
    ["left", { x: 0, y: 50 }],
    ["up", { x: 50, y: 0 }],
    ["down", { x: 50, y: 100 }],
  ] as const)(
    "falls on the side the card goes to, level with the finger: %s",
    (direction, light) => {
      expect(
        getSwipeLight(SWIPE_CARD_REST, createSwipeFrame({ direction })),
      ).toEqual(light);
    },
  );

  it("follows the finger on the card, wherever the card is", () => {
    const finger = { x: 200, y: 400 };

    expect(getSwipeLight(SWIPE_CARD_REST, createSwipeFrame({ finger })).y).toBe(
      75,
    );
    expect(
      getSwipeLight(SWIPE_CARD_REST, createSwipeFrame({ finger, y: 100 })).y,
    ).toBe(50);
  });

  it.each([
    [90, 15],
    [510, 85],
  ])("stays off the corners with the finger at %i px", (y, place) => {
    const frame = createSwipeFrame({ finger: { x: 0, y } });

    expect(getSwipeLight(SWIPE_CARD_REST, frame).y).toBe(place);
  });
});
