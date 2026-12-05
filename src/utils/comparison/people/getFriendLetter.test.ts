import { describe, expect, it } from "vitest";

import { getFriendLetter } from "./getFriendLetter";

describe("getFriendLetter()", () => {
  describe("given a comparison whose friends are told apart by letters", () => {
    it("returns the letter of the friend's slot", () => {
      expect(getFriendLetter({ isLettered: true }, { slot: 0 })).toBe("A");
      expect(getFriendLetter({ isLettered: true }, { slot: 2 })).toBe("C");
      expect(getFriendLetter({ isLettered: true }, { slot: 5 })).toBe("F");
    });
  });

  describe("given a comparison that has had one friend only", () => {
    it("returns no letter", () => {
      expect(
        getFriendLetter({ isLettered: false }, { slot: 0 }),
      ).toBeUndefined();
    });
  });
});
