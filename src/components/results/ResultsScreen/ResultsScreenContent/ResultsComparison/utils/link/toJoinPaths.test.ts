import { describe, expect, it } from "vitest";

import {
  FRIEND_ID,
  SECOND_FRIEND_ID,
  TAKER_ID,
} from "../../ResultsComparison.fixtures";
import { toJoinPaths } from "./toJoinPaths";

const IDS = [FRIEND_ID, SECOND_FRIEND_ID];

describe("toJoinPaths()", () => {
  describe("given an own result and a quiz with an address", () => {
    it("offers both: the own result compared with everyone, and the quiz with the link", () => {
      expect(toJoinPaths(IDS, TAKER_ID, "mypolitics")).toEqual({
        ownPath: `/results/${TAKER_ID}?porownaj=${TAKER_ID}.${FRIEND_ID}.${SECOND_FRIEND_ID}`,
        quizPath: `/surveys/mypolitics?porownaj=${FRIEND_ID}.${SECOND_FRIEND_ID}`,
      });
    });
  });

  describe("given only one of them", () => {
    it("offers that one", () => {
      expect(toJoinPaths(IDS, TAKER_ID)).toEqual({
        ownPath: `/results/${TAKER_ID}?porownaj=${TAKER_ID}.${FRIEND_ID}.${SECOND_FRIEND_ID}`,
      });
      expect(toJoinPaths(IDS, undefined, "mypolitics")).toEqual({
        quizPath: `/surveys/mypolitics?porownaj=${FRIEND_ID}.${SECOND_FRIEND_ID}`,
      });
    });
  });

  describe("given neither", () => {
    it("returns nothing", () => {
      expect(toJoinPaths(IDS)).toBeUndefined();
    });
  });
});
