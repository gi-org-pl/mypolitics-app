import { describe, expect, it } from "vitest";

import { moveValues } from "./moveValues";

describe("moveValues", () => {
  describe("given the person's own percents", () => {
    it.each([
      ["their own place", 0.2, { start: 40, end: 60 }],
      ["the middle", 0, { start: 50, end: 50 }],
      ["the end", 1, { start: 0, end: 100 }],
      ["the start", -1, { start: 100, end: 0 }],
    ])("moves both, as far apart as the coordinate: %s", (_, x, values) => {
      expect(moveValues({ start: 40, end: 60 }, x)).toEqual(values);
    });

    it("keeps their sum where the map allows it", () => {
      expect(moveValues({ start: 80, end: 70 }, 0.3)).toEqual({
        start: 60,
        end: 90,
      });
    });

    it("never leaves the scale", () => {
      expect(moveValues({ start: 90, end: 90 }, 1)).toEqual({
        start: 0,
        end: 100,
      });
      expect(moveValues({ start: 5, end: 5 }, -0.4)).toEqual({
        start: 40,
        end: 0,
      });
    });
  });

  describe("given an axis without values", () => {
    it("shares one hundred", () => {
      expect(moveValues({}, 0)).toEqual({ start: 50, end: 50 });
    });
  });
});
