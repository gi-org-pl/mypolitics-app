import { describe, expect, it } from "vitest";

import {
  FRIEND_ID,
  SECOND_FRIEND_ID,
  TAKER_ID,
} from "../../ResultsComparison.fixtures";
import { toJoinPaths } from "./toJoinPaths";

const PEOPLE = [{ resultId: FRIEND_ID }, { resultId: SECOND_FRIEND_ID }];

describe("toJoinPaths()", () => {
  describe("given an own result and a quiz with an address", () => {
    it("offers both: the own result compared with everyone, and the quiz with the link", () => {
      expect(toJoinPaths(PEOPLE, TAKER_ID, "mypolitics")).toEqual({
        ownPath: `/results/${TAKER_ID}?compare=${TAKER_ID}.${FRIEND_ID}.${SECOND_FRIEND_ID}`,
        quizPath: `/surveys/mypolitics?compare=${FRIEND_ID}.${SECOND_FRIEND_ID}`,
      });
    });
  });

  describe("given people with names", () => {
    it("carries the names along both ways", () => {
      expect(
        toJoinPaths(
          [
            { resultId: FRIEND_ID, name: "Ola" },
            { resultId: SECOND_FRIEND_ID },
          ],
          TAKER_ID,
          "mypolitics",
        ),
      ).toEqual({
        ownPath: `/results/${TAKER_ID}?compare=${TAKER_ID}.${FRIEND_ID}.${SECOND_FRIEND_ID}&name=&name=Ola`,
        quizPath: `/surveys/mypolitics?compare=${FRIEND_ID}.${SECOND_FRIEND_ID}&name=Ola`,
      });
    });
  });

  describe("given only one of them", () => {
    it("offers that one", () => {
      expect(toJoinPaths(PEOPLE, TAKER_ID)).toEqual({
        ownPath: `/results/${TAKER_ID}?compare=${TAKER_ID}.${FRIEND_ID}.${SECOND_FRIEND_ID}`,
      });
      expect(toJoinPaths(PEOPLE, undefined, "mypolitics")).toEqual({
        quizPath: `/surveys/mypolitics?compare=${FRIEND_ID}.${SECOND_FRIEND_ID}`,
      });
    });
  });

  describe("given nobody to join, as in a comparison with an orientation", () => {
    it("returns nothing", () => {
      expect(toJoinPaths([], TAKER_ID, "mypolitics")).toBeUndefined();
    });
  });

  describe("given neither", () => {
    it("returns nothing", () => {
      expect(toJoinPaths(PEOPLE)).toBeUndefined();
    });
  });
});
