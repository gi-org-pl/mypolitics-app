import { describe, expect, it } from "vitest";

import { getSwipeTilt } from "./getSwipeTilt";

// The card takes 0.3 of the way of the finger across.
describe("getSwipeTilt()", () => {
  it.each([
    ["straight right", "right", { x: 80, y: 0 }, 0],
    ["right and as far down", "right", { x: 80, y: 24 }, 1],
    ["right and half as far up", "right", { x: 80, y: -12 }, -0.5],
    ["left and half as far down", "left", { x: -80, y: 12 }, 0.5],
    ["up and half as far to the right", "up", { x: 12, y: -80 }, 0.5],
    ["down and much farther to the left", "down", { x: -90, y: 80 }, -1],
  ] as const)("tells how slanted the way is: %s", (_, side, offset, tilt) => {
    expect(getSwipeTilt(offset, side)).toBeCloseTo(tilt);
  });

  it("does not turn around for a pixel near the middle", () => {
    expect(Math.abs(getSwipeTilt({ x: 2, y: 0.6 }, "right"))).toBeLessThan(0.1);
  });
});
