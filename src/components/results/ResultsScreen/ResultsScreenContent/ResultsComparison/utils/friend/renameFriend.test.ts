import { describe, expect, it } from "vitest";

import { DifferenceFilter } from "@/types/comparison";

import {
  FRIEND_ID,
  groupComparison,
  moduleTaker,
  nameFriend,
  orientationComparison,
  SECOND_FRIEND_ID,
} from "../../ResultsComparison.fixtures";
import {
  type ComparingState,
  ComparisonView,
} from "../../ResultsComparison.types";
import { renameFriend } from "./renameFriend";

const rename = (state: ComparingState, id: string, name: string) =>
  renameFriend(state, id, name, moduleTaker, nameFriend) as ComparingState;

describe("renameFriend()", () => {
  describe("given a new name", () => {
    it("names the friend by it, keeps the tint, the order and the view", () => {
      const state = rename(
        { ...groupComparison, view: ComparisonView.Questions },
        SECOND_FRIEND_ID,
        "Ola",
      );

      expect(state.friends.map(({ orientation }) => orientation.name)).toEqual([
        "Znajomy A",
        "Ola",
      ]);
      expect(state.friends[1].orientation.color).toBe(
        groupComparison.friends[1].orientation.color,
      );
      expect(state.view).toBe(ComparisonView.Questions);
      expect(state.stored?.people[1].name).toBe("Ola");
    });
  });

  describe("given a chosen filter and a note of the missing", () => {
    it("keeps both", () => {
      expect(
        rename(
          {
            ...groupComparison,
            questionFilter: DifferenceFilter.Difference,
            missing: ["Znajomy C"],
          },
          FRIEND_ID,
          "Ola",
        ),
      ).toMatchObject({
        questionFilter: DifferenceFilter.Difference,
        missing: ["Znajomy C"],
      });
    });
  });

  describe("given an empty name", () => {
    it("gives the default name back", () => {
      const named = rename(groupComparison, FRIEND_ID, "Ola");

      expect(rename(named, FRIEND_ID, " ").friends[0].orientation.name).toBe(
        "Znajomy A",
      );
    });
  });

  describe("given no comparison with friends", () => {
    it("changes nothing", () => {
      expect(
        renameFriend(
          orientationComparison,
          FRIEND_ID,
          "Ola",
          moduleTaker,
          nameFriend,
        ),
      ).toBe(orientationComparison);
    });
  });
});
