import { describe, expect, it } from "vitest";

import { COMPASS_REGION_DIRECTIONS } from "@/constants/results";
import { getPolygonArea } from "@/utils/compass/geometry/getPolygonArea";
import { getPolygonCentroid } from "@/utils/compass/geometry/getPolygonCentroid";

import { smoothRegion } from "./smoothRegion";

const SQUARE = [
  { x: -0.5, y: -0.5 },
  { x: 0.5, y: -0.5 },
  { x: 0.5, y: 0.5 },
  { x: -0.5, y: 0.5 },
];

// An ellipse with semi-axes 0.4 and 0.2 around (0.1, 0.2), as 40 points.
const ELLIPSE = Array.from({ length: 40 }, (_, index) => {
  const angle = (2 * Math.PI * index) / 40;

  return { x: 0.1 + 0.4 * Math.cos(angle), y: 0.2 + 0.2 * Math.sin(angle) };
});

describe("smoothRegion()", () => {
  describe("given a square", () => {
    const smoothed = smoothRegion(SQUARE);

    it("gives the fixed number of points", () => {
      expect(smoothed).toHaveLength(COMPASS_REGION_DIRECTIONS);
    });

    it("keeps the area within 5%", () => {
      expect(getPolygonArea(smoothed)).toBeGreaterThan(0.95);
      expect(getPolygonArea(smoothed)).toBeLessThan(1.05);
    });

    it("pulls the corners in", () => {
      const corner = smoothed[COMPASS_REGION_DIRECTIONS / 8];

      expect(Math.hypot(corner.x, corner.y)).toBeLessThan(Math.SQRT1_2);
    });
  });

  describe("given an ellipse away from the origin", () => {
    const smoothed = smoothRegion(ELLIPSE);

    it("keeps its centre", () => {
      const centre = getPolygonCentroid(smoothed);

      expect(centre?.x).toBeCloseTo(0.1, 2);
      expect(centre?.y).toBeCloseTo(0.2, 2);
    });

    it("keeps the area within 5%", () => {
      const ratio = getPolygonArea(smoothed) / getPolygonArea(ELLIPSE);

      expect(ratio).toBeGreaterThan(0.95);
      expect(ratio).toBeLessThan(1.05);
    });
  });

  describe("given a polygon along the edges of the map", () => {
    it("keeps every point on the map", () => {
      const smoothed = smoothRegion([
        { x: -1, y: -1 },
        { x: 1, y: -1 },
        { x: 1, y: 1 },
        { x: -1, y: 1 },
      ]);

      for (const { x, y } of smoothed) {
        expect(Math.abs(x)).toBeLessThanOrEqual(1 + 1e-12);
        expect(Math.abs(y)).toBeLessThanOrEqual(1 + 1e-12);
      }
    });
  });

  describe("given fewer than 3 points", () => {
    it("keeps them as they are", () => {
      expect(smoothRegion(SQUARE.slice(0, 2))).toEqual(SQUARE.slice(0, 2));
    });
  });
});
