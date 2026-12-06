import { describe, expect, it } from "vitest";

import { ComparisonMode } from "@/types/comparison";
import { type ResultLoadResult, ResultLoadStatus } from "@/types/survey";

import {
  friendComparison,
  groupComparison,
  linkedComparison,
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

  describe("given a comparison that is full or nearly full", () => {
    // Friends already compared, as many as asked for, none of them the one
    // being added.
    const withFriends = (
      state: ComparingState,
      count: number,
    ): ComparingState => ({
      ...state,
      stored: {
        mode: ComparisonMode.Friend,
        people: Array.from({ length: count }, (_, slot) => ({
          resultId: `00000000-0000-4000-8000-00000000000${slot}`,
          slot,
        })),
        isLettered: true,
      },
    });
    const viewer = (count: number) => withFriends(waiting, count);
    // A link opened by someone who is not in it: nobody is the taker.
    const guest = (count: number) =>
      withFriends({ ...waiting, taker: linkedComparison.taker }, count);
    const countPeople = (state: ComparingState) =>
      (receive(READY, state) as ComparingState).stored?.people.length;

    it("adds one more to the viewer's comparison below its limit of five others", () => {
      expect(countPeople(viewer(4))).toBe(5);
    });

    it("keeps the viewer's comparison at five others, the viewer making six", () => {
      expect(countPeople(viewer(5))).toBe(5);
    });

    it("adds a sixth to a comparison opened from a link, where nobody is the viewer", () => {
      expect(linkedComparison.taker).toBeDefined();
      expect(countPeople(guest(5))).toBe(6);
    });

    it("keeps a comparison opened from a link at six", () => {
      expect(countPeople(guest(6))).toBe(6);
    });
  });

  describe("given a read nothing waits for any more", () => {
    it("changes nothing", () => {
      expect(receive(READY, friendComparison)).toBe(friendComparison);
      expect(receive(READY, waiting, "another")).toBe(waiting);
    });
  });
});
