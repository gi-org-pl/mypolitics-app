import { describe, expect, it } from "vitest";

import { debugSurvey } from "./debugSurvey.fixtures";
import { pickRandomAnswer } from "./pickRandomAnswer";

const [question] = debugSurvey.questions;

describe("pickRandomAnswer()", () => {
  describe("given the source of chance", () => {
    it.each([
      [0, "q1-a1"],
      [0.3, "q1-a2"],
      [0.5, "q1-a3"],
      [0.99, "q1-a4"],
    ])("at %f picks %s", (chance, answerId) => {
      expect(pickRandomAnswer(question, () => chance)).toBe(answerId);
    });

    it("never goes past the last answer", () => {
      expect(pickRandomAnswer(question, () => 1)).toBe("q1-a4");
    });
  });

  describe("given no source", () => {
    it("picks one of the question's answers", () => {
      const ids = question.possibleAnswers.map(({ id }) => id);

      expect(ids).toContain(pickRandomAnswer(question));
    });
  });

  describe("given a question with no answers", () => {
    it("picks nothing", () => {
      expect(pickRandomAnswer({ possibleAnswers: [] })).toBeUndefined();
    });
  });
});
