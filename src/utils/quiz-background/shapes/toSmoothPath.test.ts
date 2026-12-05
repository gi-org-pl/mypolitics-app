import { describe, expect, it } from "vitest";

import { toSmoothPath } from "./toSmoothPath";

describe("toSmoothPath()", () => {
  describe("given one point", () => {
    it("only moves to it", () => {
      expect(toSmoothPath([{ x: 1.04, y: 2 }])).toBe("M1 2");
    });
  });

  describe("given points on a line", () => {
    it("joins them with cubic segments through every point", () => {
      expect(
        toSmoothPath([
          { x: 0, y: 0 },
          { x: 6, y: 0 },
          { x: 12, y: 0 },
        ]),
      ).toBe("M0 0 C1 0 4 0 6 0 C8 0 11 0 12 0");
    });
  });
});
