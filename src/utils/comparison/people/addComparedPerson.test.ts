import { describe, expect, it } from "vitest";

import { ComparisonMode, type StoredComparison } from "@/types/comparison";

import { addComparedPerson } from "./addComparedPerson";
import { createStoredComparison } from "./createStoredComparison";
import { FRIEND_IDS } from "./people.fixtures";
import { removeComparedPerson } from "./removeComparedPerson";

const empty = createStoredComparison(ComparisonMode.Friend);

const addAll = (ids: string[], limit = 5): StoredComparison =>
  ids.reduce(
    (comparison, id) => addComparedPerson(comparison, id, limit),
    empty,
  );

describe("addComparedPerson()", () => {
  describe("given the first friend", () => {
    it("adds them in the first slot, without a letter", () => {
      expect(addComparedPerson(empty, FRIEND_IDS[0], 5)).toEqual({
        mode: ComparisonMode.Friend,
        people: [{ resultId: FRIEND_IDS[0], slot: 0 }],
        isLettered: false,
      });
    });
  });

  describe("given a second friend", () => {
    it("adds them in the next slot and tells friends apart by letters", () => {
      expect(addAll(FRIEND_IDS.slice(0, 2))).toEqual({
        mode: ComparisonMode.Friend,
        people: [
          { resultId: FRIEND_IDS[0], slot: 0 },
          { resultId: FRIEND_IDS[1], slot: 1 },
        ],
        isLettered: true,
      });
    });
  });

  describe("given a friend after someone was removed", () => {
    it("gives them the freed slot and puts them last in the order", () => {
      const comparison = removeComparedPerson(
        addAll(FRIEND_IDS.slice(0, 3)),
        FRIEND_IDS[1],
      );

      expect(addComparedPerson(comparison, FRIEND_IDS[3], 5).people).toEqual([
        { resultId: FRIEND_IDS[0], slot: 0 },
        { resultId: FRIEND_IDS[2], slot: 2 },
        { resultId: FRIEND_IDS[3], slot: 1 },
      ]);
    });
  });

  describe("given a comparison at its limit", () => {
    it("adds nobody", () => {
      const full = addAll(FRIEND_IDS.slice(0, 5));

      expect(full.people).toHaveLength(5);
      expect(addComparedPerson(full, FRIEND_IDS[5], 5)).toBe(full);
    });

    it("never goes past six people, whatever the limit", () => {
      expect(addAll(FRIEND_IDS, 10).people).toHaveLength(6);
    });
  });

  describe("given someone already in the comparison", () => {
    it("adds them once, whatever the case of the identifier", () => {
      const comparison = addAll([FRIEND_IDS[0]]);

      expect(
        addComparedPerson(comparison, ` ${FRIEND_IDS[0].toUpperCase()} `, 5),
      ).toBe(comparison);
    });
  });

  describe("given a text that is not a result identifier", () => {
    it("adds nobody", () => {
      expect(addComparedPerson(empty, "not-an-id", 5)).toBe(empty);
    });
  });
});
