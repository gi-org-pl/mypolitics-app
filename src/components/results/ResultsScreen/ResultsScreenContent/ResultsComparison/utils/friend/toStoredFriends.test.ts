import { describe, expect, it } from "vitest";

import { createLinkedComparison } from "@/utils/comparison/link/createLinkedComparison";

import {
  FRIEND_ID,
  SECOND_FRIEND_ID,
  TAKER_ID,
} from "../../ResultsComparison.fixtures";
import { toStoredFriends } from "./toStoredFriends";

describe("toStoredFriends()", () => {
  describe("given a comparison that keeps the result of the page", () => {
    it("returns everyone else, in the order kept", () => {
      expect(
        toStoredFriends(
          createLinkedComparison([
            { resultId: TAKER_ID },
            { resultId: FRIEND_ID },
            { resultId: SECOND_FRIEND_ID },
          ]),
          TAKER_ID.toUpperCase(),
        ),
      ).toEqual([
        { resultId: FRIEND_ID, slot: 1 },
        { resultId: SECOND_FRIEND_ID, slot: 2 },
      ]);
    });
  });

  describe("given a comparison of friends only", () => {
    it("returns everyone", () => {
      const stored = createLinkedComparison([
        { resultId: FRIEND_ID },
        { resultId: SECOND_FRIEND_ID },
      ]);

      expect(toStoredFriends(stored, TAKER_ID)).toEqual(stored.people);
    });
  });
});
