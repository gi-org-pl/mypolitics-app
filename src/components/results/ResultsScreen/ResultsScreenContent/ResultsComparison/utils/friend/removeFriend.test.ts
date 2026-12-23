import { describe, expect, it } from "vitest";

import { DifferenceFilter } from "@/types/comparison";

import {
  FRIEND_ID,
  friendComparison,
  groupComparison,
  moduleTaker,
  nameFriend,
  SECOND_FRIEND_ID,
} from "../../ResultsComparison.fixtures";
import {
  type ComparingState,
  ComparisonView,
  FriendRefusal,
} from "../../ResultsComparison.types";
import { removeFriend } from "./removeFriend";

const remove = (state: ComparingState, id: string) =>
  removeFriend(state, id, moduleTaker, nameFriend);

describe("removeFriend()", () => {
  describe("given a friend of a group", () => {
    it("takes them out; the one left keeps their letter and tint, and the view stays", () => {
      const state = remove(
        { ...groupComparison, view: ComparisonView.Questions },
        FRIEND_ID,
      ) as ComparingState;

      expect(state.friends.map(({ result }) => result.id)).toEqual([
        SECOND_FRIEND_ID,
      ]);
      expect(state.other.orientation).toMatchObject({
        name: "Znajomy B",
        color: groupComparison.friends[1].orientation.color,
      });
      expect(state.view).toBe(ComparisonView.Questions);
    });

    it("scores the friends left", () => {
      const state = remove(groupComparison, FRIEND_ID) as ComparingState;

      // The second friend answered as the taker did.
      expect(state.score).toBe(100);
    });
  });

  describe("given a chosen filter and a note of the missing", () => {
    it("keeps both", () => {
      expect(
        remove(
          {
            ...groupComparison,
            questionFilter: DifferenceFilter.Difference,
            missing: ["Znajomy C"],
          },
          FRIEND_ID,
        ),
      ).toMatchObject({
        questionFilter: DifferenceFilter.Difference,
        missing: ["Znajomy C"],
      });
    });
  });

  describe("given an open entry", () => {
    const refused = {
      ...groupComparison,
      entry: {
        friendId: ` ${FRIEND_ID.toUpperCase()}`,
        refusal: FriendRefusal.Added,
      },
    };

    it("empties an entry that refused the friend as already added", () => {
      expect((remove(refused, FRIEND_ID) as ComparingState).entry).toEqual({
        friendId: "",
      });
    });

    it("keeps an entry about somebody else", () => {
      expect(
        (remove(refused, SECOND_FRIEND_ID) as ComparingState).entry,
      ).toEqual(refused.entry);
    });
  });

  describe("given the last friend", () => {
    it("changes nothing: ending the comparison takes them out", () => {
      expect(remove(friendComparison, FRIEND_ID)).toBe(friendComparison);
    });
  });

  describe("given someone not in the comparison", () => {
    it("changes nothing", () => {
      expect(remove(groupComparison, "another")).toBe(groupComparison);
    });
  });
});
