import { describe, expect, it } from "vitest";

import { ComparisonMode } from "@/types/comparison";

import { isStoredComparison } from "./isStoredComparison";
import { FRIEND_IDS } from "./people.fixtures";

const comparison = {
  mode: ComparisonMode.Friend,
  people: [
    { resultId: FRIEND_IDS[0], slot: 0, name: "Ola" },
    { resultId: FRIEND_IDS[1], slot: 1 },
  ],
  isLettered: true,
};

describe("isStoredComparison()", () => {
  describe("given a comparison this app wrote", () => {
    it("accepts it", () => {
      expect(isStoredComparison(comparison)).toBe(true);
      expect(
        isStoredComparison({
          mode: ComparisonMode.Orientation,
          people: [],
          isLettered: false,
        }),
      ).toBe(true);
    });
  });

  describe("given anything else", () => {
    it("refuses it", () => {
      expect(isStoredComparison(null)).toBe(false);
      expect(isStoredComparison("comparison")).toBe(false);
      expect(isStoredComparison({ ...comparison, mode: "group" })).toBe(false);
      expect(isStoredComparison({ ...comparison, isLettered: "yes" })).toBe(
        false,
      );
      expect(
        isStoredComparison({
          ...comparison,
          people: [{ resultId: "not-an-id", slot: 0 }],
        }),
      ).toBe(false);
      expect(
        isStoredComparison({
          ...comparison,
          people: [{ resultId: FRIEND_IDS[0], slot: 6 }],
        }),
      ).toBe(false);
      expect(
        isStoredComparison({
          ...comparison,
          people: FRIEND_IDS.map((resultId) => ({ resultId, slot: 0 })),
        }),
      ).toBe(false);
    });
  });
});
