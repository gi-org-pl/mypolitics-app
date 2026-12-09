import { describe, expect, it } from "vitest";

import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { getSurveyFingerprint } from "./getSurveyFingerprint";

const AXIS = {
  id: "axis",
  type: "axis",
  positiveOrientationIds: ["a"],
  negativeOrientationIds: ["b"],
  isMain: true,
};

describe("getSurveyFingerprint()", () => {
  const survey = createSurvey();
  const base = getSurveyFingerprint(survey);

  describe("given the same quiz", () => {
    it("is the same, and not empty", () => {
      expect(getSurveyFingerprint(createSurvey())).toBe(base);
      expect(base).not.toBe("");
    });

    it("is the same in another language: the wording is not part of it", () => {
      const reworded = createSurvey({
        name: "Test quiz",
        questions: survey.questions.map((question) => ({
          ...question,
          text: "Translated",
          possibleAnswers: question.possibleAnswers.map((answer) => ({
            ...answer,
            text: "Translated",
          })),
        })),
      });

      expect(getSurveyFingerprint(reworded)).toBe(base);
    });
  });

  describe("given a quiz whose questions changed", () => {
    it("differs when a question is removed", () => {
      expect(
        getSurveyFingerprint(
          createSurvey({ questions: survey.questions.slice(1) }),
        ),
      ).not.toBe(base);
    });

    it("differs when the questions are in another order", () => {
      expect(
        getSurveyFingerprint(
          createSurvey({ questions: [...survey.questions].reverse() }),
        ),
      ).not.toBe(base);
    });

    it("differs when an answer has another identifier", () => {
      const [first, ...rest] = survey.questions;
      const [answer, ...answers] = first.possibleAnswers;
      const changed = createSurvey({
        questions: [
          {
            ...first,
            possibleAnswers: [{ ...answer, id: "other" }, ...answers],
          },
          ...rest,
        ],
      });

      expect(getSurveyFingerprint(changed)).not.toBe(base);
    });

    it("differs when an answer weighs another", () => {
      const [first, ...rest] = survey.questions;
      const [answer, ...answers] = first.possibleAnswers;
      const changed = createSurvey({
        questions: [
          {
            ...first,
            possibleAnswers: [{ ...answer, weight: 3 }, ...answers],
          },
          ...rest,
        ],
      });

      expect(getSurveyFingerprint(changed)).not.toBe(base);
    });
  });

  describe("given a quiz whose axes or orientations changed", () => {
    it("differs when an axis is added", () => {
      expect(getSurveyFingerprint(createSurvey({ axes: [AXIS] }))).not.toBe(
        base,
      );
    });

    it("differs when an axis takes other orientations", () => {
      expect(getSurveyFingerprint(createSurvey({ axes: [AXIS] }))).not.toBe(
        getSurveyFingerprint(
          createSurvey({ axes: [{ ...AXIS, positiveOrientationIds: ["c"] }] }),
        ),
      );
    });

    it("differs when the quiz has another orientation", () => {
      const changed = createSurvey({
        orientations: [{ id: "new-orientation" } as never],
      });

      expect(getSurveyFingerprint(changed)).not.toBe(base);
    });
  });
});
