import { describe, expect, it } from "vitest";

import { getSwipeNoise } from "./getSwipeNoise";

const POINTS = Array.from({ length: 400 }, (_, index) => index * 0.11 - 20);

describe("getSwipeNoise()", () => {
  it("stays between -1 and 1 and goes both ways", () => {
    const values = POINTS.map((point) => getSwipeNoise(point, point * 0.7));

    expect(Math.min(...values)).toBeGreaterThanOrEqual(-1);
    expect(Math.max(...values)).toBeLessThanOrEqual(1);
    expect(Math.min(...values)).toBeLessThan(-0.3);
    expect(Math.max(...values)).toBeGreaterThan(0.3);
  });

  it("has no jumps, not even where it starts to repeat", () => {
    for (const point of [...POINTS, 0, 16, -16]) {
      const step = getSwipeNoise(point + 0.01, 3) - getSwipeNoise(point, 3);

      expect(Math.abs(step)).toBeLessThan(0.06);
    }
  });
});
