import { describe, expect, it } from "vitest";

import { isSwipeGiven } from "./isSwipeGiven";

const STILL = { x: 0, y: 0 };

describe("isSwipeGiven()", () => {
  it.each([
    ["at the threshold", { x: 90, y: 0 }, STILL, "x", true],
    ["short of it", { x: 89, y: 0 }, STILL, "x", false],
    ["thrown", { x: 45, y: 0 }, { x: 500, y: 0 }, "x", true],
    ["thrown too soon", { x: 44, y: 0 }, { x: 2000, y: 0 }, "x", false],
    ["full, on its way back", { x: 90, y: 0 }, { x: -900, y: 0 }, "x", true],
    ["up at the threshold", { x: 0, y: -90 }, STILL, "y", true],
    ["thrown up", { x: 0, y: -68 }, { x: 0, y: -600 }, "y", true],
    ["thrown up too soon", { x: 0, y: -60 }, { x: 0, y: -900 }, "y", false],
  ] as const)(
    "tells of a card let go of %s",
    (_, offset, velocity, axis, is) => {
      expect(isSwipeGiven({ offset, velocity, axis, threshold: 90 })).toBe(is);
    },
  );
});
