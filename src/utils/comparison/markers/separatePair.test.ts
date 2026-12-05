import { describe, expect, it } from "vitest";

import { separatePair } from "./separatePair";

const bounds = { left: 0, top: 0, right: 300, bottom: 300 };

describe("separatePair()", () => {
  describe("given two points far enough apart", () => {
    it("returns them as they are", () => {
      const first = { x: 100, y: 100 };
      const second = { x: 200, y: 200 };

      expect(separatePair(first, second, 30, bounds)).toEqual([first, second]);
    });
  });

  describe("given two identical points", () => {
    it("pushes them apart horizontally, the first to the left", () => {
      expect(separatePair({ x: 150, y: 150 }, { x: 150, y: 150 }, 30)).toEqual([
        { x: 135, y: 150 },
        { x: 165, y: 150 },
      ]);
    });
  });

  describe("given two points too close", () => {
    it("pushes each away by half of what is missing, along the line between them", () => {
      const [first, second] = separatePair(
        { x: 100, y: 100 },
        { x: 106, y: 108 },
        30,
        bounds,
      );

      // 10 px apart: each moves 10 px along the direction (0.6, 0.8).
      expect(first.x).toBeCloseTo(94);
      expect(first.y).toBeCloseTo(92);
      expect(second.x).toBeCloseTo(112);
      expect(second.y).toBeCloseTo(116);
    });
  });

  describe("given a point stopped by the edge of the box", () => {
    it("moves the other one the rest of the way", () => {
      expect(separatePair({ x: 0, y: 0 }, { x: 0, y: 0 }, 30, bounds)).toEqual([
        { x: 0, y: 0 },
        { x: 30, y: 0 },
      ]);
      expect(
        separatePair({ x: 300, y: 150 }, { x: 300, y: 150 }, 30, bounds),
      ).toEqual([
        { x: 270, y: 150 },
        { x: 300, y: 150 },
      ]);
    });
  });

  describe("given a pair the box stops on the line between them", () => {
    it("pushes them apart across the line, the first up", () => {
      const [first, second] = separatePair(
        { x: 0, y: 150 },
        { x: 10, y: 150 },
        30,
        { left: 0, top: 0, right: 10, bottom: 300 },
      );

      expect(first.x).toBe(0);
      expect(first.y).toBeCloseTo(135.858);
      expect(second.x).toBe(10);
      expect(second.y).toBeCloseTo(164.142);
      expect(Math.hypot(second.x - first.x, second.y - first.y)).toBeCloseTo(
        30,
      );
    });
  });
});
