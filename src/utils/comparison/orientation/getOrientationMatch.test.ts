import { describe, expect, it } from "vitest";

import { getOrientationMatch } from "./getOrientationMatch";

describe("getOrientationMatch()", () => {
  describe("given an orientation the result scored", () => {
    it("is its points out of its maximum, as a whole percent", () => {
      expect(
        getOrientationMatch({ ko: { points: 18, maximum: 42 } }, "ko"),
      ).toBe(43);
    });
  });

  describe("given an orientation the quiz gave nothing to score", () => {
    it("has no match", () => {
      expect(
        getOrientationMatch({ ko: { points: 0, maximum: 0 } }, "ko"),
      ).toBeUndefined();
      expect(getOrientationMatch({}, "ko")).toBeUndefined();
    });
  });
});
