import { describe, expect, it } from "vitest";

import { getSwipeReach } from "./getSwipeReach";

describe("getSwipeReach()", () => {
  it.each([
    ["right", 30],
    ["left", -30],
    ["up", 50],
    ["down", -50],
  ] as const)("goes %s by %i", (direction, reach) => {
    expect(getSwipeReach({ x: 30, y: -50 }, direction)).toBe(reach);
  });
});
