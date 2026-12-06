import { describe, expect, it } from "vitest";

import { getDistanceToRect } from "./getDistanceToRect";

const RECT = { x: 10, y: 20, width: 100, height: 50 };

describe("getDistanceToRect()", () => {
  describe("given a point inside the rectangle or on its edge", () => {
    it("returns 0", () => {
      expect(getDistanceToRect({ x: 50, y: 40 }, RECT)).toBe(0);
      expect(getDistanceToRect({ x: 10, y: 20 }, RECT)).toBe(0);
    });
  });

  describe("given a point beside an edge", () => {
    it("returns the distance to that edge", () => {
      expect(getDistanceToRect({ x: 0, y: 40 }, RECT)).toBe(10);
      expect(getDistanceToRect({ x: 50, y: 90 }, RECT)).toBe(20);
    });
  });

  describe("given a point beyond a corner", () => {
    it("returns the distance to the corner", () => {
      expect(getDistanceToRect({ x: 113, y: 74 }, RECT)).toBe(5);
    });
  });

  describe("given no rectangle", () => {
    it("returns infinity", () => {
      expect(getDistanceToRect({ x: 0, y: 0 })).toBe(Number.POSITIVE_INFINITY);
    });
  });
});
