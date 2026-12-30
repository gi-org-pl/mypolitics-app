import { describe, expect, it } from "vitest";

import { getSwipeFill } from "./getSwipeFill";
import { isSwipeGiven } from "./isSwipeGiven";

const STILL = { x: 0, y: 0 };

describe("getSwipeFill()", () => {
  it.each([
    ["right", { x: 36, y: 10 }, 0.5],
    ["left", { x: -18, y: 0 }, 0.25],
    ["up", { x: 0, y: -72 }, 1],
    ["down", { x: 0, y: 300 }, 1],
    ["down", { x: 0, y: -20 }, 0],
  ] as const)("is the share of the way gone %s", (direction, offset, fill) => {
    expect(getSwipeFill(offset, direction, 72)).toBe(fill);
  });

  it("is full exactly where letting go gives the answer", () => {
    for (let x = 0; x <= 120; x += 1) {
      const offset = { x, y: 0 };

      expect(getSwipeFill(offset, "right", 72) === 1).toBe(
        isSwipeGiven({ offset, velocity: STILL, axis: "x", threshold: 72 }),
      );
    }
  });
});
