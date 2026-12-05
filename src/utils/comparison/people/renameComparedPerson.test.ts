import { describe, expect, it } from "vitest";

import { ComparisonMode, type StoredComparison } from "@/types/comparison";

import { FRIEND_IDS } from "./people.fixtures";
import { renameComparedPerson } from "./renameComparedPerson";

const comparison: StoredComparison = {
  mode: ComparisonMode.Friend,
  people: [
    { resultId: FRIEND_IDS[0], slot: 0 },
    { resultId: FRIEND_IDS[1], slot: 1, name: "Ola" },
  ],
  isLettered: true,
};

describe("renameComparedPerson()", () => {
  describe("given a name", () => {
    it("names the person, trimmed, and keeps their slot", () => {
      expect(
        renameComparedPerson(comparison, FRIEND_IDS[0], "  Marek "),
      ).toEqual({
        ...comparison,
        people: [
          { resultId: FRIEND_IDS[0], slot: 0, name: "Marek" },
          { resultId: FRIEND_IDS[1], slot: 1, name: "Ola" },
        ],
      });
    });
  });

  describe("given an empty name", () => {
    it("gives the person their default name back", () => {
      expect(
        renameComparedPerson(comparison, FRIEND_IDS[1], "   ").people[1],
      ).toEqual({ resultId: FRIEND_IDS[1], slot: 1 });
    });
  });

  describe("given someone not in the comparison", () => {
    it("renames nobody", () => {
      expect(renameComparedPerson(comparison, FRIEND_IDS[5], "Marek")).toEqual(
        comparison,
      );
    });
  });
});
