import { describe, expect, it } from "vitest";

import { getRayDistance } from "./getRayDistance";

const SQUARE = [
  { x: -1, y: -1 },
  { x: 1, y: -1 },
  { x: 1, y: 1 },
  { x: -1, y: 1 },
];
const CENTRE = { x: 0, y: 0 };

describe("getRayDistance()", () => {
  describe("given a square of side 2 around the origin", () => {
    it("is 1 along an axis", () => {
      expect(getRayDistance(SQUARE, CENTRE, 0)).toBeCloseTo(1, 12);
      expect(getRayDistance(SQUARE, CENTRE, Math.PI / 2)).toBeCloseTo(1, 12);
      expect(getRayDistance(SQUARE, CENTRE, Math.PI)).toBeCloseTo(1, 12);
    });

    it("is the half diagonal towards a corner", () => {
      expect(getRayDistance(SQUARE, CENTRE, Math.PI / 4)).toBeCloseTo(
        Math.SQRT2,
        12,
      );
    });
  });

  describe("given an origin off the middle", () => {
    it("measures from the origin", () => {
      expect(getRayDistance(SQUARE, { x: 0.5, y: 0 }, 0)).toBeCloseTo(0.5, 12);
      expect(getRayDistance(SQUARE, { x: 0.5, y: 0 }, Math.PI)).toBeCloseTo(
        1.5,
        12,
      );
    });
  });

  describe("given a ray that misses the polygon", () => {
    it("is 0", () => {
      expect(getRayDistance(SQUARE, { x: 3, y: 0 }, 0)).toBe(0);
    });
  });
});
