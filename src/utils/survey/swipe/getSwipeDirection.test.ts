import { describe, expect, it } from "vitest";

import { getSwipeDirection } from "./getSwipeDirection";

describe("getSwipeDirection()", () => {
  it.each([
    [{ x: 20, y: -90 }, "x", "right"],
    [{ x: -20, y: 90 }, "x", "left"],
    [{ x: 90, y: -20 }, "y", "up"],
    [{ x: -90, y: 20 }, "y", "down"],
  ] as const)("reads %o along %s as %s", (point, axis, direction) => {
    expect(getSwipeDirection(point, axis)).toBe(direction);
  });
});
