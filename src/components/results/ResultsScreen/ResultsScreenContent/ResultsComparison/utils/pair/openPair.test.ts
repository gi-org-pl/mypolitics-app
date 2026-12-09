import { describe, expect, it } from "vitest";

import { PersonKind } from "@/types/comparison";

import {
  FRIEND_ID,
  friendComparison,
  groupComparison,
  linkedComparison,
  moduleTaker,
  SECOND_FRIEND_ID,
} from "../../ResultsComparison.fixtures";
import {
  type ComparingState,
  ComparisonView,
} from "../../ResultsComparison.types";
import { openPair } from "./openPair";

const open = (state: ComparingState, first: number, second: number) =>
  openPair(state, first, second, moduleTaker) as ComparingState;

describe("openPair()", () => {
  describe("given a group, and a pair of two friends", () => {
    const state = open(groupComparison, 1, 2);

    it("compares the two on their own, the first in the place of the taker", () => {
      expect(state.pair?.context.result.id).toBe(FRIEND_ID);
      expect(state.pair?.comparison.other.orientation.id).toBe(
        SECOND_FRIEND_ID,
      );
      expect(state.pair?.comparison.friends).toHaveLength(1);
    });

    it("draws the first by their name and tint in the group, so nobody is you", () => {
      expect(state.pair?.comparison.taker).toMatchObject({
        id: FRIEND_ID,
        kind: PersonKind.Friend,
        name: "Znajomy A",
      });
    });

    it("keeps the group as it was under the pair", () => {
      expect({ ...state, pair: undefined }).toEqual({
        ...groupComparison,
        pair: undefined,
      });
    });

    it("lays out the result of the first", () => {
      expect(state.pair?.context.resolved.modules.length).toBeGreaterThan(0);
      expect(state.pair?.comparison.modules).toBeDefined();
    });
  });

  describe("given a pair of the taker and a friend", () => {
    const state = open(groupComparison, 0, 2);

    it("compares the taker with that friend, the taker being you", () => {
      expect(state.pair?.context).toBe(moduleTaker);
      expect(state.pair?.comparison.other.orientation.id).toBe(
        SECOND_FRIEND_ID,
      );
      expect(state.pair?.comparison.taker).toBeUndefined();
    });
  });

  describe("given a group on its overview", () => {
    it("opens the pair on the overview too", () => {
      const state = open(
        { ...groupComparison, view: ComparisonView.Overview },
        1,
        2,
      );

      expect(state.pair?.comparison.view).toBe(ComparisonView.Overview);
    });
  });

  describe("given a group on its results", () => {
    it("opens the pair on its results", () => {
      expect(open(groupComparison, 0, 1).pair?.comparison.view).toBe(
        ComparisonView.Results,
      );
    });
  });

  describe("given a group opened from a link by someone who is not in it", () => {
    it("draws the result of the page as its person of the link", () => {
      expect(open(linkedComparison, 0, 1).pair?.comparison.taker?.name).toBe(
        "Znajomy A",
      );
    });
  });

  describe("given anything else", () => {
    it("changes nothing", () => {
      expect(open(friendComparison, 0, 1)).toBe(friendComparison);
      expect(open(groupComparison, 2, 1)).toBe(groupComparison);
      expect(open(groupComparison, 0, 3)).toBe(groupComparison);
      expect(open(groupComparison, -1, 1)).toBe(groupComparison);

      const opened = open(groupComparison, 1, 2);

      expect(open(opened, 0, 1)).toBe(opened);
    });
  });
});
