import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { getExampleResult } from "./getExampleResult";

const LEFT = createOrientation("left", "Lewica");
const RIGHT = createOrientation("right", "Prawica");
const base = createSurvey();
const [question] = base.questions;
const survey = createSurvey({
  orientations: [LEFT, RIGHT],
  questions: [
    {
      ...question,
      possibleAnswers: [
        { id: "yes", text: "Tak", weight: 1, orientationIds: ["left"] },
        { id: "no", text: "Nie", weight: 1, orientationIds: ["right"] },
      ],
    },
  ],
});

describe("getExampleResult()", () => {
  describe("given an answer set", () => {
    it("scores it by the quiz's arithmetic and keeps the answers", () => {
      const answers = [{ questionId: question.id, answerId: "yes" }];
      const result = getExampleResult(survey, answers);

      expect(result.answers).toBe(answers);
      expect(result.scores.left.points).toBeGreaterThan(
        result.scores.right.points,
      );
      expect(Object.keys(result.scores.left).sort()).toEqual([
        "maximum",
        "points",
      ]);
    });
  });

  describe("given the other answer", () => {
    it("scores the other orientation higher", () => {
      const result = getExampleResult(survey, [
        { questionId: question.id, answerId: "no" },
      ]);

      expect(result.scores.right.points).toBeGreaterThan(
        result.scores.left.points,
      );
    });
  });
});
