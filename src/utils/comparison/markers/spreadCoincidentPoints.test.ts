import { describe, expect, it } from "vitest";

import { spreadCoincidentPoints } from "./spreadCoincidentPoints";

describe("spreadCoincidentPoints()", () => {
  describe("given two identical points", () => {
    it("spreads them apart horizontally, the first to the left", () => {
      const [first, second] = spreadCoincidentPoints(
        [
          { x: 150, y: 150 },
          { x: 150, y: 150 },
        ],
        30,
      );

      expect(first.x).toBeCloseTo(135);
      expect(first.y).toBeCloseTo(150);
      expect(second.x).toBeCloseTo(165);
      expect(second.y).toBeCloseTo(150);
    });
  });

  describe("given six identical points", () => {
    it("spreads them on a circle, every neighbour the distance apart", () => {
      const spread = spreadCoincidentPoints(
        Array.from({ length: 6 }, () => ({ x: 50, y: 50 })),
        30,
      );

      expect(spread[0].x).toBeCloseTo(20);
      expect(spread[0].y).toBeCloseTo(50);
      expect(spread[1].x).toBeCloseTo(35);
      expect(spread[1].y).toBeCloseTo(24.019);
      expect(spread[3].x).toBeCloseTo(80);
      for (const [index, point] of spread.entries()) {
        const next = spread[(index + 1) % spread.length];

        expect(Math.hypot(next.x - point.x, next.y - point.y)).toBeCloseTo(30);
      }
    });
  });

  describe("given points that differ", () => {
    it("leaves them where they are", () => {
      const points = [
        { x: 150, y: 150 },
        { x: 151, y: 150 },
      ];

      expect(spreadCoincidentPoints(points, 30)).toEqual(points);
    });
  });
});
