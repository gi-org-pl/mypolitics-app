import { describe, expect, it } from "vitest";

import { type ResultLoadResult, ResultLoadStatus } from "@/types/survey";

import {
  friendComparison,
  groupComparison,
  moduleSecondFriendResult,
  moduleTaker,
  nameFriend,
  SECOND_FRIEND_ID,
} from "../../ResultsComparison.fixtures";
import {
  type ComparingState,
  ComparisonView,
  FriendRefusal,
} from "../../ResultsComparison.types";
import { receiveAnotherFriend } from "./receiveAnotherFriend";

const READY: ResultLoadResult = {
  status: ResultLoadStatus.Ready,
  result: moduleSecondFriendResult,
};

const waiting: ComparingState = {
  ...friendComparison,
  view: ComparisonView.Questions,
  entry: { friendId: SECOND_FRIEND_ID, requestedId: SECOND_FRIEND_ID },
};

const receive = (
  load: ResultLoadResult,
  state: ComparingState = waiting,
  requestedId = SECOND_FRIEND_ID,
) => receiveAnotherFriend(state, requestedId, load, moduleTaker, nameFriend);

describe("receiveAnotherFriend()", () => {
  describe("given a result that can be used", () => {
    it("adds the friend last, closes the entry and keeps the view shown", () => {
      expect(receive(READY)).toEqual({
        ...groupComparison,
        view: ComparisonView.Questions,
      });
    });
  });

  describe("given a result that cannot be used", () => {
    it("refuses it in the entry, with the text kept", () => {
      expect(receive({ status: ResultLoadStatus.NotFound })).toEqual({
        ...waiting,
        entry: {
          friendId: SECOND_FRIEND_ID,
          refusal: FriendRefusal.Unreadable,
        },
      });
    });
  });

  describe("given a read nothing waits for any more", () => {
    it("changes nothing", () => {
      expect(receive(READY, friendComparison)).toBe(friendComparison);
      expect(receive(READY, waiting, "another")).toBe(waiting);
    });
  });
});
