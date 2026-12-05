import { describe, expect, it } from "vitest";

import { getPolygonArea } from "./getPolygonArea";

const SQUARE = [
  { x: -1, y: -1 },
  { x: 1, y: -1 },
  { x: 1, y: 1 },
  { x: -1, y: 1 },
];

describe("getPolygonArea()", () => {
  describe("given a square of side 2", () => {
    it("is 4", () => {
      expect(getPolygonArea(SQUARE)).toBeCloseTo(4, 12);
    });

    it("is the same when the points go the other way round", () => {
      expect(getPolygonArea([...SQUARE].reverse())).toBeCloseTo(4, 12);
    });
  });

  describe("given a right triangle with legs 1 and 2", () => {
    it("is 1", () => {
      expect(
        getPolygonArea([
          { x: 0, y: 0 },
          { x: 1, y: 0 },
          { x: 0, y: 2 },
        ]),
      ).toBeCloseTo(1, 12);
    });
  });

  describe("given fewer than 3 points", () => {
    it.each([
      [[]],
      [[{ x: 0, y: 0 }]],
      [SQUARE.slice(0, 2)],
    ])("is 0 for %j", (points) => {
      expect(getPolygonArea(points)).toBe(0);
    });
  });
});
