import { describe, expect, it } from "vitest";

import {
  choosingFriend,
  FRIEND_ID,
  friendComparison,
} from "../../ResultsComparison.fixtures";
import { closeFriendEntry } from "./closeFriendEntry";

describe("closeFriendEntry()", () => {
  describe("given an open entry", () => {
    it("closes it, with what was typed in it", () => {
      expect(
        closeFriendEntry({
          ...friendComparison,
          entry: { friendId: FRIEND_ID, requestedId: FRIEND_ID },
        }).entry,
      ).toBeUndefined();
    });
  });

  describe("given no open entry", () => {
    it("changes nothing", () => {
      expect(closeFriendEntry(friendComparison)).toBe(friendComparison);
      expect(closeFriendEntry(choosingFriend)).toBe(choosingFriend);
    });
  });
});
