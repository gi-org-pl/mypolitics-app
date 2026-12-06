import { describe, expect, it } from "vitest";

import { FriendNotice } from "../../FriendForm/FriendForm.types";
import { FRIEND_ID } from "../../ResultsComparison.fixtures";
import { FriendRefusal } from "../../ResultsComparison.types";
import { getEntryNotice } from "./getEntryNotice";

describe("getEntryNotice()", () => {
  describe("given an empty field", () => {
    it("gives the hint", () => {
      expect(getEntryNotice({ friendId: "" })).toBe(FriendNotice.Hint);
    });
  });

  describe("given a text that is no identifier", () => {
    it("says so", () => {
      expect(getEntryNotice({ friendId: "Ola" })).toBe(FriendNotice.Invalid);
    });
  });

  describe("given an identifier asked for", () => {
    it("says that the result is on the way", () => {
      expect(
        getEntryNotice({ friendId: FRIEND_ID, requestedId: FRIEND_ID }),
      ).toBe(FriendNotice.Fetching);
    });
  });

  describe("given a refused result", () => {
    it.each([
      [FriendRefusal.Own, FriendNotice.Own],
      [FriendRefusal.Added, FriendNotice.Added],
      [FriendRefusal.OtherSurvey, FriendNotice.OtherSurvey],
      [FriendRefusal.Unreadable, FriendNotice.Unreadable],
    ])("says why: %s", (refusal, notice) => {
      expect(getEntryNotice({ friendId: FRIEND_ID, refusal })).toBe(notice);
    });
  });
});
