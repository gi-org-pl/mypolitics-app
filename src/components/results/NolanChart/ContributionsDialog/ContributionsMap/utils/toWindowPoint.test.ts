import { describe, expect, it } from "vitest";

import { WINDOW_INSET, WINDOW_VIEW_SIZE } from "../ContributionsMap.constants";
import { toWindowPoint } from "./toWindowPoint";

const WHOLE_MAP = { centre: { x: 0, y: 0 }, half: 1, scale: 1 };
const ZOOMED = { centre: { x: 0.2, y: -0.1 }, half: 0.4, scale: 2.5 };
const FAR_EDGE = WINDOW_VIEW_SIZE - WINDOW_INSET;

describe("toWindowPoint()", () => {
  describe("given the whole map", () => {
    it("places the corners at the inset and the middle in the middle", () => {
      expect(toWindowPoint({ x: -1, y: 1 }, WHOLE_MAP)).toEqual({
        x: WINDOW_INSET,
        y: WINDOW_INSET,
      });
      expect(toWindowPoint({ x: 1, y: -1 }, WHOLE_MAP)).toEqual({
        x: FAR_EDGE,
        y: FAR_EDGE,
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

    it("puts its edges at the inset, inside the drawing", () => {
      const corner = toWindowPoint({ x: -0.2, y: 0.3 }, ZOOMED);

      expect(corner.x).toBeCloseTo(WINDOW_INSET, 12);
      expect(corner.y).toBeCloseTo(WINDOW_INSET, 12);
    });

    it("places a point outside the window beyond the inset", () => {
      expect(toWindowPoint({ x: 1, y: -1 }, ZOOMED).x).toBeGreaterThan(
        FAR_EDGE,
      );
    });
  });
});
