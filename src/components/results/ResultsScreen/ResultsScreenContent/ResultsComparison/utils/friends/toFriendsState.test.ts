import { describe, expect, it } from "vitest";

import { ComparisonMode } from "@/types/comparison";
import { getAgreementScore } from "@/utils/comparison/agreement/getAgreementScore";
import { addComparedPerson } from "@/utils/comparison/people/addComparedPerson";
import { createStoredComparison } from "@/utils/comparison/people/createStoredComparison";
import { renameComparedPerson } from "@/utils/comparison/people/renameComparedPerson";

import {
  FRIEND_ID,
  moduleFriendResult,
  moduleSecondFriendResult,
  moduleTaker,
  nameFriend,
  SECOND_FRIEND_ID,
} from "../../ResultsComparison.fixtures";
import { ComparisonStatus } from "../../ResultsComparison.types";
import { toFriendsState } from "./toFriendsState";

const EMERALD = "oklch(76.5% 0.177 163.223)";
const SKY = "oklch(74.6% 0.16 232.661)";

const one = addComparedPerson(
  createStoredComparison(ComparisonMode.Friend),
  FRIEND_ID,
  5,
);
const two = addComparedPerson(one, SECOND_FRIEND_ID, 5);

describe("toFriendsState()", () => {
  describe("given one friend", () => {
    const state = toFriendsState(
      [moduleFriendResult],
      one,
      moduleTaker,
      nameFriend,
    );

    it("compares with the friend, by the name without a letter, in the first tint", () => {
      expect(state.status).toBe(ComparisonStatus.Comparing);
      expect(state.friends).toHaveLength(1);
      expect(state.other).toBe(state.friends[0]);
      expect(state.other.orientation).toMatchObject({
        id: FRIEND_ID,
        name: "Znajomy",
        color: EMERALD,
      });
      expect(state.stored).toBe(one);
    });

    it("scores the two as a comparison with one friend does", () => {
      expect(state.score).toBe(
        getAgreementScore(
          moduleTaker.survey,
          moduleTaker.result.answers,
          state.other,
        ),
      );
    });
  });

  describe("given two friends", () => {
    const state = toFriendsState(
      [moduleFriendResult, moduleSecondFriendResult],
      two,
      moduleTaker,
      nameFriend,
    );

    it("names them by letter and draws each in the tint of their slot", () => {
      expect(
        state.friends.map(({ orientation }) => [
          orientation.name,
          orientation.color,
        ]),
      ).toEqual([
        ["Znajomy A", EMERALD],
        ["Znajomy B", SKY],
      ]);
    });

    it("scores the whole group: the mean of its three pairs", () => {
      // The taker and the friend agree on 25%, the taker and the second
      // friend, who answered as the taker did, on 100%, and the two friends
      // on 25%.
      expect(state.score).toBe(50);
    });
  });

  describe("given a name given here", () => {
    it("names the friend by it", () => {
      const state = toFriendsState(
        [moduleFriendResult],
        renameComparedPerson(one, FRIEND_ID, "Ola"),
        moduleTaker,
        nameFriend,
      );

      expect(state.other.orientation.name).toBe("Ola");
    });
  });

  describe("given a friend this browser does not keep", () => {
    it("names them by the name without a letter, in the colour of a friend", () => {
      const state = toFriendsState(
        [moduleFriendResult],
        createStoredComparison(ComparisonMode.Friend),
        moduleTaker,
        nameFriend,
      );

      expect(state.other.orientation).toMatchObject({
        name: "Znajomy",
        color: EMERALD,
      });
    });
  });
});
