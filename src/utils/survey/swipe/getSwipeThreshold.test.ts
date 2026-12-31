import { describe, expect, it } from "vitest";

import { getSwipeThreshold } from "./getSwipeThreshold";

describe("getSwipeThreshold()", () => {
  it.each([
    [280, 60],
    [360, 72],
    [700, 88],
  ])("is, for a card %i px wide, %i px", (width, threshold) => {
    expect(getSwipeThreshold(width)).toBe(threshold);
  });
});
