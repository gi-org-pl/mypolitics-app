import { describe, expect, it } from "vitest";

import { createLinkedComparison } from "@/utils/comparison/link/createLinkedComparison";

import {
  choosingFriend,
  FRIEND_ID,
  friendComparison,
  groupComparison,
  linkedComparison,
  orientationComparison,
  SECOND_FRIEND_ID,
  TAKER_ID,
} from "../../ResultsComparison.fixtures";
import { toComparisonPeople } from "./toComparisonPeople";

describe("toComparisonPeople()", () => {
  describe("given a comparison with friends", () => {
    it("returns the result of the page first, then every friend in order", () => {
      expect(toComparisonPeople(groupComparison, TAKER_ID)).toEqual([
        { resultId: TAKER_ID },
        { resultId: FRIEND_ID },
        { resultId: SECOND_FRIEND_ID },
      ]);
    });

    it("returns the identifiers in lower case", () => {
      expect(
        toComparisonPeople(friendComparison, TAKER_ID.toUpperCase()),
      ).toEqual([{ resultId: TAKER_ID }, { resultId: FRIEND_ID }]);
    });
  });

  describe("given people with names given here", () => {
    it("carries each name with its person, also the result of the page's", () => {
      const named = createLinkedComparison([
        { resultId: TAKER_ID, name: "Adam" },
        { resultId: FRIEND_ID },
        { resultId: SECOND_FRIEND_ID, name: "Ola" },
      ]);

      expect(
        toComparisonPeople({ ...linkedComparison, stored: named }, TAKER_ID),
      ).toEqual([
        { resultId: TAKER_ID, name: "Adam" },
        { resultId: FRIEND_ID },
        { resultId: SECOND_FRIEND_ID, name: "Ola" },
      ]);
    });
  });

  describe("given an orientation, or no comparison", () => {
    it("returns none", () => {
      expect(toComparisonPeople(orientationComparison, TAKER_ID)).toEqual([]);
      expect(toComparisonPeople(choosingFriend, TAKER_ID)).toEqual([]);
    });
  });
});
