import { describe, expect, it } from "vitest";

import { ComparisonMode } from "@/types/comparison";
import { FRIEND_IDS } from "@/utils/comparison/people/people.fixtures";

import { createLinkedComparison } from "./createLinkedComparison";

describe("createLinkedComparison()", () => {
  describe("given the identifiers of a link", () => {
    it("keeps everyone in the order of the link, each in the slot of their place", () => {
      expect(createLinkedComparison(FRIEND_IDS.slice(0, 3))).toEqual({
        mode: ComparisonMode.Friend,
        people: [
          { resultId: FRIEND_IDS[0], slot: 0 },
          { resultId: FRIEND_IDS[1], slot: 1 },
          { resultId: FRIEND_IDS[2], slot: 2 },
        ],
        isLettered: true,
      });
    });

    it("tells two people apart by letters too", () => {
      expect(createLinkedComparison(FRIEND_IDS.slice(0, 2)).isLettered).toBe(
        true,
      );
    });

    it("keeps the identifiers in lower case", () => {
      expect(
        createLinkedComparison([FRIEND_IDS[0].toUpperCase()]).people,
      ).toEqual([{ resultId: FRIEND_IDS[0], slot: 0 }]);
    });
  });
});
