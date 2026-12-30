import { describe, expect, it } from "vitest";

import { getSwipeAxis } from "./getSwipeAxis";

describe("getSwipeAxis()", () => {
  it.each([
    [{ x: 4, y: -5 }, undefined],
    [{ x: 9, y: 2 }, "x"],
    [{ x: -12, y: 11 }, "x"],
    [{ x: 3, y: -9 }, "y"],
  ])("is, for a finger moved by %o, %s", (way, axis) => {
    expect(getSwipeAxis(way)).toBe(axis);
  });
});
