import { describe, expect, it } from "vitest";

import {
  choosingFriend,
  FRIEND_ID,
  friendComparison,
  groupComparison,
  orientationComparison,
  SECOND_FRIEND_ID,
  TAKER_ID,
} from "../../ResultsComparison.fixtures";
import { toComparisonIds } from "./toComparisonIds";

describe("toComparisonIds()", () => {
  describe("given a comparison with friends", () => {
    it("returns the result of the page first, then every friend in order", () => {
      expect(toComparisonIds(groupComparison, TAKER_ID)).toEqual([
        TAKER_ID,
        FRIEND_ID,
        SECOND_FRIEND_ID,
      ]);
    });

    it("returns the identifiers in lower case", () => {
      expect(toComparisonIds(friendComparison, TAKER_ID.toUpperCase())).toEqual(
        [TAKER_ID, FRIEND_ID],
      );
    });
  });

  describe("given an orientation, or no comparison", () => {
    it("returns none", () => {
      expect(toComparisonIds(orientationComparison, TAKER_ID)).toEqual([]);
      expect(toComparisonIds(choosingFriend, TAKER_ID)).toEqual([]);
    });
  });
});
