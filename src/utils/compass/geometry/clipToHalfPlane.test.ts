import { describe, expect, it } from "vitest";

import { clipToHalfPlane } from "./clipToHalfPlane";
import { getPolygonArea } from "./getPolygonArea";

const SQUARE = [
  { x: -1, y: -1 },
  { x: 1, y: -1 },
  { x: 1, y: 1 },
  { x: -1, y: 1 },
];

describe("clipToHalfPlane()", () => {
  describe("given a square and a vertical line through its middle", () => {
    const left = clipToHalfPlane(SQUARE, { x: 1, y: 0 }, 0);

    it("keeps the left half", () => {
      expect(getPolygonArea(left)).toBeCloseTo(2, 12);
      expect(left.every(({ x }) => x <= 1e-12)).toBe(true);
    });
  });

  describe("given a diagonal line", () => {
    it("cuts off a corner", () => {
      // The corner beyond x + y = 1 is a right triangle with legs 1.
      expect(
        getPolygonArea(clipToHalfPlane(SQUARE, { x: 1, y: 1 }, 1)),
      ).toBeCloseTo(3.5, 12);
    });
  });

  describe("given a line the whole polygon lies within", () => {
    it("keeps the polygon as it is", () => {
      expect(clipToHalfPlane(SQUARE, { x: 1, y: 0 }, 2)).toEqual(SQUARE);
    });
  });

  describe("given a line the whole polygon lies beyond", () => {
    it("keeps nothing", () => {
      expect(clipToHalfPlane(SQUARE, { x: 1, y: 0 }, -2)).toEqual([]);
    });
  });
});
