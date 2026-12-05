import { describe, expect, it } from "vitest";

import {
  choosingFriend,
  friendComparison,
  groupComparison,
  orientationComparison,
} from "../../ResultsComparison.fixtures";
import type { ComparisonState } from "../../ResultsComparison.types";
import { openFriendEntry } from "./openFriendEntry";

describe("openFriendEntry()", () => {
  describe("given a comparison with friends that has room for one more", () => {
    it.each([
      ["one friend", friendComparison],
      ["two friends", groupComparison],
    ])("opens an empty entry: %s", (_, state) => {
      expect(openFriendEntry(state)).toEqual({
        ...state,
        entry: { friendId: "" },
      });
    });
  });

  describe("given a comparison with five friends", () => {
    it("opens nothing", () => {
      const full = {
        ...groupComparison,
        friends: Array.from({ length: 5 }, () => groupComparison.friends[0]),
      };

      expect(openFriendEntry(full)).toBe(full);
    });
  });

  describe("given an entry already open", () => {
    it("keeps it as it is", () => {
      const open = { ...friendComparison, entry: { friendId: "abc" } };

      expect(openFriendEntry(open)).toBe(open);
    });
  });

  describe("given no comparison with friends", () => {
    it.each([
      ["the taker chooses", choosingFriend],
      ["an orientation is compared", orientationComparison],
    ] as [string, ComparisonState][])("opens nothing: %s", (_, state) => {
      expect(openFriendEntry(state)).toBe(state);
    });
  });
});
