import { describe, expect, it } from "vitest";

import { getSwipeThreshold } from "./getSwipeThreshold";

describe("getSwipeThreshold()", () => {
  it.each([
    [280, 80],
    [360, 90],
    [700, 110],
  ])("is, for a card %i px wide, %i px", (width, threshold) => {
    expect(getSwipeThreshold(width)).toBe(threshold);
  });
});
