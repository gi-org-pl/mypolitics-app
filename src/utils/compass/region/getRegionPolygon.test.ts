import { describe, expect, it } from "vitest";

import { COMPASS_REGION_COVERAGE } from "@/constants/results";
import { getPolygonArea } from "@/utils/compass/geometry/getPolygonArea";
import { isInsideConvexPolygon } from "@/utils/compass/geometry/isInsideConvexPolygon";

import { getRegionPolygon } from "./getRegionPolygon";

// A grid of 21 by 21 points over [-0.5, 0.5] on both axes.
const GRID = Array.from({ length: 21 * 21 }, (_, index) => ({
  x: -0.5 + (index % 21) * 0.05,
  y: -0.5 + Math.floor(index / 21) * 0.05,
}));

const share = (polygon: ReturnType<typeof getRegionPolygon>) =>
  GRID.filter((point) => isInsideConvexPolygon(polygon, point)).length /
  GRID.length;

describe("getRegionPolygon()", () => {
  describe("given a spread of points", () => {
    const polygon = getRegionPolygon(GRID);

    it("holds at least the share asked for", () => {
      expect(share(polygon)).toBeGreaterThanOrEqual(COMPASS_REGION_COVERAGE);
    });

    it("leaves some points out", () => {
      expect(share(polygon)).toBeLessThan(1);
    });

    it("stays within the spread", () => {
      expect(getPolygonArea(polygon)).toBeLessThanOrEqual(1 + 1e-9);
    });
  });

  describe("given a smaller share", () => {
    it("gives a smaller polygon", () => {
      expect(getPolygonArea(getRegionPolygon(GRID, 0.5))).toBeLessThan(
        getPolygonArea(getRegionPolygon(GRID)),
      );
    });
  });

  describe("given points beyond the map", () => {
    it("cuts the polygon at the map's edge", () => {
      const far = GRID.map(({ x, y }) => ({ x: x * 4, y: y * 4 }));

      for (const { x, y } of getRegionPolygon(far)) {
        expect(Math.abs(x)).toBeLessThanOrEqual(1 + 1e-12);
        expect(Math.abs(y)).toBeLessThanOrEqual(1 + 1e-12);
      }
    });
  });

  describe("given fewer than 3 points", () => {
    it("gives no polygon", () => {
      expect(getRegionPolygon(GRID.slice(0, 2))).toEqual([]);
    });
  });
});
