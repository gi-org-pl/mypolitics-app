import { describe, expect, it } from "vitest";

import { ComparisonMode, type StoredComparison } from "@/types/comparison";

import { FRIEND_IDS } from "./people.fixtures";
import { removeComparedPerson } from "./removeComparedPerson";

const comparison: StoredComparison = {
  mode: ComparisonMode.Friend,
  people: [
    { resultId: FRIEND_IDS[0], slot: 0 },
    { resultId: FRIEND_IDS[1], slot: 1, name: "Ola" },
    { resultId: FRIEND_IDS[2], slot: 2 },
  ],
  isLettered: true,
};

describe("removeComparedPerson()", () => {
  describe("given a person of the comparison", () => {
    it("removes them, and the others keep their slots and names", () => {
      expect(removeComparedPerson(comparison, FRIEND_IDS[0])).toEqual({
        ...comparison,
        people: [
          { resultId: FRIEND_IDS[1], slot: 1, name: "Ola" },
          { resultId: FRIEND_IDS[2], slot: 2 },
        ],
      });
    });
  });

  describe("given one friend left", () => {
    it("keeps the letters, so the friend is not renamed", () => {
      const left = [FRIEND_IDS[1], FRIEND_IDS[2]].reduce(
        removeComparedPerson,
        comparison,
      );

      expect(left.people).toEqual([{ resultId: FRIEND_IDS[0], slot: 0 }]);
      expect(left.isLettered).toBe(true);
    });
  });

  describe("given nobody left", () => {
    it("drops the letters", () => {
      expect(
        FRIEND_IDS.slice(0, 3).reduce(removeComparedPerson, comparison),
      ).toEqual({ mode: ComparisonMode.Friend, people: [], isLettered: false });
    });
  });

  describe("given someone not in the comparison", () => {
    it("removes nobody", () => {
      expect(removeComparedPerson(comparison, FRIEND_IDS[5])).toEqual(
        comparison,
      );
    });
  });
});
