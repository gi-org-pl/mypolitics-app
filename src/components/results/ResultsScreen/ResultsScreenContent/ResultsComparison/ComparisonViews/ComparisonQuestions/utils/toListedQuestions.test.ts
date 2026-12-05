import { describe, expect, it } from "vitest";

import { getComparedQuestions } from "@/utils/comparison/answers/getComparedQuestions";

import {
  friendComparison,
  groupComparison,
  moduleTaker,
} from "../../../ResultsComparison.fixtures";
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
  });
});
