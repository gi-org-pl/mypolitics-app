import { describe, expect, it } from "vitest";

import { ComparisonMode } from "@/types/comparison";
import { type ResultLoadResult, ResultLoadStatus } from "@/types/survey";
import { addComparedPerson } from "@/utils/comparison/people/addComparedPerson";
import { createStoredComparison } from "@/utils/comparison/people/createStoredComparison";
import { renameComparedPerson } from "@/utils/comparison/people/renameComparedPerson";

import { INITIAL_COMPARISON_STATE } from "../../ResultsComparison.constants";
import {
  FRIEND_ID,
  friendComparison,
  moduleFriendResult,
  moduleSecondFriendResult,
  moduleTaker,
  nameFriend,
  SECOND_FRIEND_ID,
} from "../../ResultsComparison.fixtures";
import {
  type ComparingState,
  type ComparisonState,
  ComparisonStatus,
  type RestoringState,
} from "../../ResultsComparison.types";
import { receiveStoredFriends } from "./receiveStoredFriends";

const kept = renameComparedPerson(
  addComparedPerson(
    addComparedPerson(
      createStoredComparison(ComparisonMode.Friend),
      FRIEND_ID,
      5,
    ),
    SECOND_FRIEND_ID,
    5,
  ),
  SECOND_FRIEND_ID,
  "Ola",
);

const restoring: RestoringState = {
  status: ComparisonStatus.Restoring,
  mode: ComparisonMode.Friend,
  friendId: "",
  stored: kept,
};

const ready = (result: typeof moduleFriendResult): ResultLoadResult => ({
  status: ResultLoadStatus.Ready,
  result,
});

const receive = (
  loads: ResultLoadResult[],
  state: ComparisonState = restoring,
) => receiveStoredFriends(state, loads, moduleTaker, nameFriend);

describe("receiveStoredFriends()", () => {
  describe("given every result read", () => {
    it("runs the comparison again, with the names and the order kept", () => {
      const state = receive([
        ready(moduleFriendResult),
        ready(moduleSecondFriendResult),
      ]) as ComparingState;

      expect(state.status).toBe(ComparisonStatus.Comparing);
      expect(state.friends.map(({ orientation }) => orientation.name)).toEqual([
        "Znajomy A",
        "Ola",
      ]);
      expect(state.stored).toEqual(kept);
    });
  });

  describe("given a result that cannot be read any more", () => {
    it("leaves that friend out, and the others keep their slots", () => {
      const state = receive([
        { status: ResultLoadStatus.NotFound },
        ready(moduleSecondFriendResult),
      ]) as ComparingState;

      expect(state.friends.map(({ result }) => result.id)).toEqual([
        SECOND_FRIEND_ID,
      ]);
      expect(state.stored?.people).toEqual([kept.people[1]]);
      expect(state.other.orientation.name).toBe("Ola");
    });
  });

  describe("given no result that can be read", () => {
    it("opens the mode selector", () => {
      expect(
        receive([
          { status: ResultLoadStatus.Failed },
          { status: ResultLoadStatus.NotFound },
        ]),
      ).toBe(INITIAL_COMPARISON_STATE);
    });
  });

  describe("given reads nothing waits for any more", () => {
    it("changes nothing", () => {
      expect(receive([ready(moduleFriendResult)], friendComparison)).toBe(
        friendComparison,
      );
    });
  });
});
