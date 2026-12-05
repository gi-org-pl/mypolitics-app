import { describe, expect, it } from "vitest";

import { movePointAlong } from "./movePointAlong";

const bounds = { left: 0, top: 0, right: 300, bottom: 300 };

describe("movePointAlong()", () => {
  describe("given room to move", () => {
    it("moves the whole distance", () => {
      expect(
        movePointAlong({ x: 100, y: 100 }, { x: 1, y: 0 }, 15, bounds),
      ).toEqual([{ x: 115, y: 100 }, 0]);
      expect(movePointAlong({ x: 100, y: 100 }, { x: 0, y: -1 }, 15)).toEqual([
        { x: 100, y: 85 },
        0,
      ]);
    });
  });

  describe("given the edge of the box in the way", () => {
    it("stops at the edge and returns what is left", () => {
      expect(
        movePointAlong({ x: 290, y: 100 }, { x: 1, y: 0 }, 15, bounds),
      ).toEqual([{ x: 300, y: 100 }, 5]);
      expect(
        movePointAlong({ x: 0, y: 100 }, { x: -1, y: 0 }, 15, bounds),
      ).toEqual([{ x: 0, y: 100 }, 15]);
    });
  });
});
