import { describe, expect, it } from "vitest";

import { createReadySampleQuiz } from "@/utils/quiz-draft/sampleQuiz.fixtures";
import { toAppSurvey } from "@/utils/quiz-draft/to-app/toAppSurvey";
import { pickOrientationAnswer } from "@/utils/survey/debug/pickOrientationAnswer";

import { getSampleResult } from "./getSampleResult";

const survey = toAppSurvey(createReadySampleQuiz(), "pl");

describe("getSampleResult()", () => {
  describe("given a quiz with orientations and questions", () => {
    it("answers every question as the orientations would, taking turns", () => {
      const { answers } = getSampleResult(survey);

      expect(answers).toHaveLength(survey.questions.length);
      survey.questions.forEach((question, index) => {
        expect(answers[index]).toEqual({
          questionId: question.id,
          answerId: pickOrientationAnswer(
            question,
            survey.orientations[index % survey.orientations.length].id,
          ),
        });
      });
    });

    it("scores every orientation, and gives the same result every time", () => {
      const result = getSampleResult(survey);

      expect(Object.keys(result.scores).sort()).toEqual(
        survey.orientations.map(({ id }) => id).sort(),
      );
      expect(
        Object.values(result.scores).some(({ maximum }) => maximum > 0),
      ).toBe(true);
      expect(getSampleResult(survey)).toEqual(result);
    });
  });

  describe("given a quiz without orientations", () => {
    it("answers nothing", () => {
      expect(getSampleResult({ ...survey, orientations: [] }).answers).toEqual(
        [],
      );
    });
  });

  describe("given a question with no answers", () => {
    it("leaves it out", () => {
      const [first, ...rest] = survey.questions;
      const result = getSampleResult({
        ...survey,
        questions: [{ ...first, possibleAnswers: [] }, ...rest],
      });

      expect(result.answers.map(({ questionId }) => questionId)).not.toContain(
        first.id,
      );
    });
  });
});
