import { describe, expect, it } from "vitest";

import { getArrowShape } from "./getArrowShape";

describe("getArrowShape()", () => {
  describe("given an arrow pointing right", () => {
    const shape = getArrowShape({ x: 10, y: 50 }, { x: 60, y: 50 });

    it("puts the tip at the end and the line up to the base of the head", () => {
      expect(shape.head[0]).toEqual({ x: 60, y: 50 });
      expect(shape.line).toEqual([
        { x: 10, y: 50 },
        { x: 56, y: 50 },
      ]);
    });

    it("spreads the back corners of the head across the arrow", () => {
      expect(shape.head[1]).toEqual({ x: 56, y: 52.4 });
      expect(shape.head[2]).toEqual({ x: 56, y: 47.6 });
    });
  });

  describe("given a gap", () => {
    it("moves the tip back by it", () => {
      expect(
        getArrowShape({ x: 10, y: 50 }, { x: 60, y: 50 }, 5).head[0],
      ).toEqual({ x: 55, y: 50 });
    });
  });

  describe("given an arrow shorter than its head", () => {
    it("still draws the whole head, from the start", () => {
      const shape = getArrowShape({ x: 10, y: 50 }, { x: 12, y: 50 });

      expect(shape.head[0]).toEqual({ x: 14, y: 50 });
      expect(shape.line[1]).toEqual({ x: 10, y: 50 });
    });
  });
});
