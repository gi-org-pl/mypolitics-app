import { describe, expect, it } from "vitest";

import { getPolygonCentroid } from "./getPolygonCentroid";

describe("getPolygonCentroid()", () => {
  describe("given a rectangle away from the origin", () => {
    it("is its middle", () => {
      const centre = getPolygonCentroid([
        { x: 0.2, y: 0.1 },
        { x: 0.6, y: 0.1 },
        { x: 0.6, y: 0.3 },
        { x: 0.2, y: 0.3 },
      ]);

      expect(centre?.x).toBeCloseTo(0.4, 12);
      expect(centre?.y).toBeCloseTo(0.2, 12);
    });
  });

  describe("given a triangle", () => {
    it("is the mean of its corners", () => {
      const centre = getPolygonCentroid([
        { x: 0, y: 0 },
        { x: 0.9, y: 0 },
        { x: 0, y: 0.3 },
      ]);

      expect(centre?.x).toBeCloseTo(0.3, 12);
      expect(centre?.y).toBeCloseTo(0.1, 12);
    });
  });

  describe("given points that enclose no area", () => {
    it("is the mean of the points", () => {
      const centre = getPolygonCentroid([
        { x: 0, y: 0 },
        { x: 0.4, y: 0.2 },
      ]);

      expect(centre?.x).toBeCloseTo(0.2, 12);
      expect(centre?.y).toBeCloseTo(0.1, 12);
    });
  });

  describe("given no points", () => {
    it("is null", () => {
      expect(getPolygonCentroid([])).toBeNull();
    });
  });
});
