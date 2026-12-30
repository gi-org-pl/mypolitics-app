import { describe, expect, it } from "vitest";

import {
  NOTHING_MOVED,
  RESULT_ARROWS,
} from "@/utils/compass/contributions/resolvedContributions.fixtures";

import { getStrongestArrow } from "./getStrongestArrow";

describe("getStrongestArrow()", () => {
  it("finds the longest arrow, wherever it is", () => {
    expect(getStrongestArrow([...RESULT_ARROWS].reverse())?.categoryName).toBe(
      "Światopogląd",
    );
  });

  describe("given arrows of one length", () => {
    it("takes the first", () => {
      const [arrow] = RESULT_ARROWS;

      expect(
        getStrongestArrow([arrow, { ...arrow, categoryId: "second" }]),
      ).toBe(arrow);
    });
  });

  describe("given a result nothing moved", () => {
    it("finds none", () => {
      expect(getStrongestArrow(NOTHING_MOVED.arrows)).toBeUndefined();
    });
  });
});
