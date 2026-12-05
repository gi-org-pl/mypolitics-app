import { describe, expect, it } from "vitest";

import { isInsideConvexPolygon } from "./isInsideConvexPolygon";

const TRIANGLE = [
  { x: 0, y: 0 },
  { x: 1, y: 0 },
  { x: 0, y: 1 },
];

describe("isInsideConvexPolygon()", () => {
  describe("given a point inside", () => {
    it("is true, whichever way round the polygon goes", () => {
      expect(isInsideConvexPolygon(TRIANGLE, { x: 0.2, y: 0.2 })).toBe(true);
      expect(
        isInsideConvexPolygon([...TRIANGLE].reverse(), { x: 0.2, y: 0.2 }),
      ).toBe(true);
    });
  });

  describe("given a point on an edge or a corner", () => {
    it("is true", () => {
      expect(isInsideConvexPolygon(TRIANGLE, { x: 0.5, y: 0 })).toBe(true);
      expect(isInsideConvexPolygon(TRIANGLE, { x: 1, y: 0 })).toBe(true);
    });
  });

  describe("given a point outside", () => {
    it("is false", () => {
      expect(isInsideConvexPolygon(TRIANGLE, { x: 0.6, y: 0.6 })).toBe(false);
      expect(isInsideConvexPolygon(TRIANGLE, { x: -0.1, y: 0.5 })).toBe(false);
    });
  });

  describe("given fewer than 3 points", () => {
    it("is false", () => {
      expect(
        isInsideConvexPolygon(TRIANGLE.slice(0, 2), { x: 0.5, y: 0 }),
      ).toBe(false);
    });
  });
});
