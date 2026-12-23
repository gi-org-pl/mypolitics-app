import { describe, expect, it } from "vitest";
import { getMapPoint } from "@/utils/results/compass/getMapPoint";
import { MAP_MARKER_DISTANCE } from "../CompassMap.constants";
import { getMarkerPositions } from "./getMarkerPositions";

// The distance between two marks, in shares of the map.
const getDistance = (
  first: { x: number; y: number },
  second: { x: number; y: number },
) => {
  const a = getMapPoint(first);
  const b = getMapPoint(second);

  return Math.hypot(b.x - a.x, b.y - a.y);
};

describe("getMarkerPositions()", () => {
  describe("given points far apart", () => {
    it("leaves them where they are", () => {
      const points = [
        { x: -0.5, y: 0.5 },
        { x: 0.5, y: -0.5 },
      ];

      const [first, second] = getMarkerPositions(points);

      expect(first.x).toBeCloseTo(-0.5);
      expect(first.y).toBeCloseTo(0.5);
      expect(second.x).toBeCloseTo(0.5);
      expect(second.y).toBeCloseTo(-0.5);
    });
  });

  describe("given the taker and a friend on one point", () => {
    it("draws them apart, the taker to the left", () => {
      const [taker, friend] = getMarkerPositions([
        { x: 0.1, y: -0.2 },
        { x: 0.1, y: -0.2 },
      ]);

      expect(taker.x).toBeLessThan(friend.x);
      expect(getDistance(taker, friend)).toBeCloseTo(MAP_MARKER_DISTANCE);
    });
  });

  describe("given six points close together", () => {
    it("draws every two of them apart", () => {
      const placed = getMarkerPositions(
        [0, 0.02, 0.04, 0.06, 0.08, 0.1].map((x) => ({ x, y: x })),
      );

      for (const [index, first] of placed.entries()) {
        for (const second of placed.slice(index + 1)) {
          expect(getDistance(first, second)).toBeGreaterThan(
            MAP_MARKER_DISTANCE - 1e-3,
          );
        }
      }
    });
  });

  describe("given points at a corner", () => {
    it("keeps them inside the map", () => {
      for (const { x, y } of getMarkerPositions([
        { x: 1, y: 1 },
        { x: 1, y: 1 },
      ])) {
        expect(Math.abs(x)).toBeLessThanOrEqual(1);
        expect(Math.abs(y)).toBeLessThanOrEqual(1);
      }
    });
  });
});
