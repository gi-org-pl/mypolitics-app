import { describe, expect, it } from "vitest";

import { toSidePosition } from "./toSidePosition";

describe("toSidePosition()", () => {
  describe("given totals of every side", () => {
    it("places the taker as getNolanPosition does", () => {
      expect(
        toSidePosition([
          { points: 0, maximum: 10 },
          { points: 10, maximum: 10 },
          { points: 5, maximum: 10 },
          { points: 5, maximum: 10 },
        ]),
      ).toEqual({ x: 1, y: 0 });
    });

    it("gives a negative coordinate when the start side leads", () => {
      const position = toSidePosition([
        { points: 3, maximum: 4 },
        { points: 1, maximum: 4 },
        { points: 0, maximum: 4 },
        { points: 2, maximum: 4 },
      ]);

      expect(position?.x).toBeCloseTo(-0.5, 12);
      expect(position?.y).toBeCloseTo(0.5, 12);
    });
  });

  describe("given a side without a maximum", () => {
    it("is null", () => {
      expect(
        toSidePosition([
          { points: 0, maximum: 0 },
          { points: 1, maximum: 1 },
          { points: 1, maximum: 1 },
          { points: 1, maximum: 1 },
        ]),
      ).toBeNull();
    });
  });

  describe("given fewer than four sides", () => {
    it("is null", () => {
      expect(toSidePosition([{ points: 1, maximum: 1 }])).toBeNull();
    });
  });
});
