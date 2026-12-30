import { describe, expect, it } from "vitest";

import { isSwipeGiven } from "./isSwipeGiven";

const STILL = { x: 0, y: 0 };

describe("isSwipeGiven()", () => {
  it.each([
    ["at the threshold", { x: 90, y: 0 }, STILL, "x", true],
    ["short of it", { x: 89, y: 0 }, STILL, "x", false],
    ["flicked", { x: 40, y: 0 }, { x: 400, y: 0 }, "x", true],
    ["hardly moved", { x: 20, y: 0 }, { x: 2000, y: 0 }, "x", false],
    ["thrown back", { x: 95, y: 0 }, { x: -300, y: 0 }, "x", false],
    ["up at the threshold", { x: 0, y: -90 }, STILL, "y", true],
    ["flicked up", { x: 0, y: -50 }, { x: 0, y: -600 }, "y", true],
    ["flicked up lightly", { x: 0, y: -50 }, { x: 0, y: -400 }, "y", false],
  ] as const)(
    "tells of a card let go of %s",
    (_, offset, velocity, axis, is) => {
      expect(isSwipeGiven({ offset, velocity, axis, threshold: 90 })).toBe(is);
    },
  );
});
