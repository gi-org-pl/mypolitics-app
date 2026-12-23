import { describe, expect, it } from "vitest";

import {
  FRIEND_ID,
  friendComparison,
  linkedComparison,
  SECOND_FRIEND_ID,
  TAKER_ID,
} from "../../ResultsComparison.fixtures";
import type { ComparingState } from "../../ResultsComparison.types";
import { FriendRefusal } from "../../ResultsComparison.types";
import { enterAnotherFriendId } from "./enterAnotherFriendId";

const open = { ...friendComparison, entry: { friendId: "" } };

const enter = (text: string) => enterAnotherFriendId(open, text, TAKER_ID);

describe("enterAnotherFriendId()", () => {
  describe("given the identifier of another result", () => {
    it("asks for it, in lower case, with the text kept as typed", () => {
      const text = ` ${SECOND_FRIEND_ID.toUpperCase()} `;

      expect((enter(text) as ComparingState).entry).toEqual({
        friendId: text,
        requestedId: SECOND_FRIEND_ID,
      });
    });
  });

  describe("given a text that is no identifier", () => {
    it("keeps the text and asks for nothing", () => {
      expect(enter("Ola")).toEqual({ ...open, entry: { friendId: "Ola" } });
    });
  });

  describe("given the taker's own identifier", () => {
    it("refuses it without a request", () => {
      expect(enter(TAKER_ID)).toEqual({
        ...open,
        entry: { friendId: TAKER_ID, refusal: FriendRefusal.Own },
      });
    });
  });

  describe("given a comparison opened from a link by someone who is not in it", () => {
    it("refuses the result of the page as one already in the comparison", () => {
      const linked = { ...linkedComparison, entry: { friendId: "" } };

      expect(enterAnotherFriendId(linked, TAKER_ID, TAKER_ID)).toEqual({
        ...linked,
        entry: { friendId: TAKER_ID, refusal: FriendRefusal.Added },
      });
    });
  });

  describe("given a friend already in the comparison", () => {
    it("refuses them without a request", () => {
      expect(enter(FRIEND_ID)).toEqual({
        ...open,
        entry: { friendId: FRIEND_ID, refusal: FriendRefusal.Added },
      });
    });
  });

  describe("given no open entry", () => {
    it("changes nothing", () => {
      expect(
        enterAnotherFriendId(friendComparison, SECOND_FRIEND_ID, TAKER_ID),
      ).toBe(friendComparison);
    });
  });
});
