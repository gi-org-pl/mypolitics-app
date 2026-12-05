import { describe, expect, it } from "vitest";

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
