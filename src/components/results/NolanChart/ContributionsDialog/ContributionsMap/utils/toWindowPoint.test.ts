import { describe, expect, it } from "vitest";

import { toWindowPoint } from "./toWindowPoint";

const WHOLE_MAP = { centre: { x: 0, y: 0 }, half: 1, scale: 1 };
const ZOOMED = { centre: { x: 0.2, y: -0.1 }, half: 0.4, scale: 2.5 };

describe("toWindowPoint()", () => {
  describe("given the whole map", () => {
    it("places the corners and the middle as the map does", () => {
      expect(toWindowPoint({ x: -1, y: 1 }, WHOLE_MAP)).toEqual({ x: 0, y: 0 });
      expect(toWindowPoint({ x: 1, y: -1 }, WHOLE_MAP)).toEqual({
        x: 100,
        y: 100,
      });
      expect(toWindowPoint({ x: 0, y: 0 }, WHOLE_MAP)).toEqual({
        x: 50,
        y: 50,
      });
    });
  });

  describe("given a zoomed window", () => {
    it("puts its centre in the middle", () => {
      const point = toWindowPoint({ x: 0.2, y: -0.1 }, ZOOMED);

      expect(point.x).toBeCloseTo(50, 12);
      expect(point.y).toBeCloseTo(50, 12);
    });

    it("puts its edges at the edges of the drawing", () => {
      const corner = toWindowPoint({ x: -0.2, y: 0.3 }, ZOOMED);

      expect(corner.x).toBeCloseTo(0, 12);
      expect(corner.y).toBeCloseTo(0, 12);
    });

    it("places a point outside the window beyond the drawing", () => {
      expect(toWindowPoint({ x: 1, y: -1 }, ZOOMED).x).toBeGreaterThan(100);
    });
  });
});
