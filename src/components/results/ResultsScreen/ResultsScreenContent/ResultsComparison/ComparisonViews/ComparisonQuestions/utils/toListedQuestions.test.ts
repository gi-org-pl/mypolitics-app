import { describe, expect, it } from "vitest";

import { Agreement } from "@/types/comparison";
import { getComparedQuestions } from "@/utils/comparison/answers/getComparedQuestions";

import {
  friendComparison,
  groupComparison,
  moduleTaker,
} from "../../../ResultsComparison.fixtures";
import { findCompared, groupQuestions } from "../ComparisonQuestions.fixtures";
import { toListedQuestions } from "./toListedQuestions";

const compare = (comparison: typeof friendComparison) =>
  toListedQuestions(
    getComparedQuestions(
      moduleTaker.survey,
      moduleTaker.result.answers,
      comparison.other,
    ),
    comparison.friends,
  );

describe("toListedQuestions()", () => {
  describe("given one friend", () => {
    it("gives each question the distance and the answers of the two", () => {
      const [first] = compare(friendComparison);

      expect(first.answers).toHaveLength(2);
      expect(first.answers[0]).toEqual(first.answer ? [first.answer] : []);
      expect(first.answers[1]).toEqual(first.otherAnswers);
      expect(first.distance).toEqual(expect.any(Number));
    });
  });

  describe("given a group", () => {
    it("gives each question the answers of the taker and of every friend", () => {
      expect(compare(groupComparison)[0].answers).toHaveLength(3);
    });

    it("says they agree only where all of them chose the same answer, whoever was added first", () => {
      // The second friend answered as the taker did, the first one otherwise
      // on three of the four questions all of them answered.
      const [first, second] = groupComparison.friends;
      const countAgreements = (friends: typeof groupComparison.friends) =>
        compare({ ...groupComparison, other: friends[0], friends }).filter(
          ({ agreement, distance }) =>
            agreement === Agreement.Agree && distance === 0,
        ).length;

      expect(countAgreements([first, second])).toBe(1);
      expect(countAgreements([second, first])).toBe(1);
    });

    it("puts them as far apart as the two furthest answers are", () => {
      // The taker and the first friend chose the first answer, the second
      // friend the last of four.
      expect(findCompared(groupQuestions, "democracy")).toMatchObject({
        agreement: Agreement.Disagree,
        distance: 3,
      });
    });

    it("compares nobody on a question that somebody did not answer", () => {
      const { agreement, distance, answers } = findCompared(
        groupQuestions,
        "army",
      );

      expect(answers.some((given) => given.length === 0)).toBe(true);
      expect(agreement).toBe(Agreement.Neither);
      expect(distance).toBeUndefined();
    });
  });
});
