import { describe, expect, it } from "vitest";

import { ComparisonMode } from "@/types/comparison";
import { type ResultLoadResult, ResultLoadStatus } from "@/types/survey";
import { createLinkedComparison } from "@/utils/comparison/link/createLinkedComparison";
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
  otherTaker,
  SECOND_FRIEND_ID,
  TAKER_ID,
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

    it("names that friend among the missing", () => {
      const state = receive([
        { status: ResultLoadStatus.NotFound },
        ready(moduleSecondFriendResult),
      ]) as ComparingState;

      expect(state.missing).toEqual(["Znajomy A"]);
    });
  });

  describe("given every result read again", () => {
    it("names nobody among the missing", () => {
      const state = receive([
        ready(moduleFriendResult),
        ready(moduleSecondFriendResult),
      ]) as ComparingState;

      expect(state.missing).toBeUndefined();
    });
  });

  describe("given no result that can be read", () => {
    it("opens the mode selector, and names who could not be read", () => {
      expect(
        receive([
          { status: ResultLoadStatus.Failed },
          { status: ResultLoadStatus.NotFound },
        ]),
      ).toEqual({ ...INITIAL_COMPARISON_STATE, missing: ["Znajomy A", "Ola"] });
    });
  });

  describe("given a comparison kept for a result that is not the viewer's", () => {
    const receiveOthers = (loads: ResultLoadResult[]) =>
      receiveStoredFriends(restoring, loads, otherTaker, nameFriend);

    it("puts the person of the page first, and moves the letters after them", () => {
      const state = receiveOthers([
        ready(moduleFriendResult),
        ready(moduleSecondFriendResult),
      ]) as ComparingState;

      expect(state.taker?.name).toBe("Znajomy A");
      expect(state.friends.map(({ orientation }) => orientation.name)).toEqual([
        "Znajomy B",
        "Ola",
      ]);
      expect(state.stored?.people.map(({ resultId }) => resultId)).toEqual([
        TAKER_ID,
        FRIEND_ID,
        SECOND_FRIEND_ID,
      ]);
    });

    it("names a missing friend by the same letter", () => {
      const state = receiveOthers([
        { status: ResultLoadStatus.NotFound },
        ready(moduleSecondFriendResult),
      ]) as ComparingState;

      expect(state.missing).toEqual(["Znajomy B"]);
    });
  });

  describe("given a link opened by someone who is not in it", () => {
    const linked: RestoringState = {
      ...restoring,
      stored: createLinkedComparison([
        { resultId: TAKER_ID },
        { resultId: FRIEND_ID },
        { resultId: SECOND_FRIEND_ID },
      ]),
    };

    it("keeps the result of the page as the first person of the link", () => {
      const state = receive(
        [ready(moduleFriendResult), ready(moduleSecondFriendResult)],
        linked,
      ) as ComparingState;

      expect(state.taker?.name).toBe("Znajomy A");
      expect(state.friends.map(({ orientation }) => orientation.name)).toEqual([
        "Znajomy B",
        "Znajomy C",
      ]);
    });

    it("keeps it when another person cannot be read", () => {
      const state = receive(
        [
          { status: ResultLoadStatus.NotFound },
          ready(moduleSecondFriendResult),
        ],
        linked,
      ) as ComparingState;

      expect(state.stored?.people.map(({ resultId }) => resultId)).toEqual([
        TAKER_ID,
        SECOND_FRIEND_ID,
      ]);
      expect(state.missing).toEqual(["Znajomy B"]);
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
