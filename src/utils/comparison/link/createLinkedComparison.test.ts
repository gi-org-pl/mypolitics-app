import { describe, expect, it } from "vitest";

import { ComparisonMode } from "@/types/comparison";
import { FRIEND_IDS } from "@/utils/comparison/people/people.fixtures";

import { createLinkedComparison } from "./createLinkedComparison";

const toPeople = (ids: string[]) => ids.map((resultId) => ({ resultId }));

describe("createLinkedComparison()", () => {
  describe("given the people of a link", () => {
    it("keeps everyone in the order of the link, each in the slot of their place", () => {
      expect(createLinkedComparison(toPeople(FRIEND_IDS.slice(0, 3)))).toEqual({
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
      expect(
        createLinkedComparison(toPeople(FRIEND_IDS.slice(0, 2))).isLettered,
      ).toBe(true);
    });

    it("keeps the identifiers in lower case", () => {
      expect(
        createLinkedComparison(toPeople([FRIEND_IDS[0].toUpperCase()])).people,
      ).toEqual([{ resultId: FRIEND_IDS[0], slot: 0 }]);
    });

    it("keeps the names of the link", () => {
      expect(
        createLinkedComparison([
          { resultId: FRIEND_IDS[0] },
          { resultId: FRIEND_IDS[1], name: "Ola" },
        ]).people,
      ).toEqual([
        { resultId: FRIEND_IDS[0], slot: 0 },
        { resultId: FRIEND_IDS[1], slot: 1, name: "Ola" },
      ]);
    });
  });
});
