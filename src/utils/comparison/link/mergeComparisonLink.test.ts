import { describe, expect, it } from "vitest";

import { ComparisonMode } from "@/types/comparison";
import { createStoredComparison } from "@/utils/comparison/people/createStoredComparison";
import { FRIEND_IDS } from "@/utils/comparison/people/people.fixtures";

import { mergeComparisonLink } from "./mergeComparisonLink";

describe("mergeComparisonLink()", () => {
  describe("given an empty comparison", () => {
    it("adds everyone of the link, in its order", () => {
      expect(
        mergeComparisonLink(
          createStoredComparison(ComparisonMode.Friend),
          FRIEND_IDS.slice(0, 2),
          5,
        ),
      ).toEqual({
        mode: ComparisonMode.Friend,
        people: [
          { resultId: FRIEND_IDS[0], slot: 0 },
          { resultId: FRIEND_IDS[1], slot: 1 },
        ],
        isLettered: true,
      });
    });
  });

  describe("given a comparison with people in it", () => {
    it("keeps them as they are and adds the others after them", () => {
      const comparison = {
        mode: ComparisonMode.Friend,
        people: [{ resultId: FRIEND_IDS[1], slot: 0, name: "Ola" }],
        isLettered: false,
      };

      expect(
        mergeComparisonLink(comparison, [FRIEND_IDS[1], FRIEND_IDS[2]], 5)
          .people,
      ).toEqual([
        { resultId: FRIEND_IDS[1], slot: 0, name: "Ola" },
        { resultId: FRIEND_IDS[2], slot: 1 },
      ]);
    });
  });

  describe("given more people than the limit", () => {
    it("adds nobody beyond it", () => {
      expect(
        mergeComparisonLink(
          createStoredComparison(ComparisonMode.Friend),
          FRIEND_IDS.slice(0, 4),
          2,
        ).people.map(({ resultId }) => resultId),
      ).toEqual(FRIEND_IDS.slice(0, 2));
    });
  });
});
