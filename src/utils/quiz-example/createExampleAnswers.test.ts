import { describe, expect, it } from "vitest";

import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { createExampleAnswers } from "./createExampleAnswers";

const survey = createSurvey();

describe("createExampleAnswers()", () => {
  describe("given a quiz, a slug and a seed", () => {
    it("answers every question once, in order, with one of its own answers", () => {
      const answers = createExampleAnswers(survey, "mypolitics", 0);

      expect(answers.map(({ questionId }) => questionId)).toEqual(
        survey.questions.map(({ id }) => id),
      );
      for (const [index, { answerId }] of answers.entries()) {
        expect(
          survey.questions[index].possibleAnswers.map(({ id }) => id),
        ).toContain(answerId);
      }
    });

    it("gives the same set for the same slug and seed", () => {
      expect(createExampleAnswers(survey, "mypolitics", 2)).toEqual(
        createExampleAnswers(survey, "mypolitics", 2),
      );
    });

    it("gives other sets for other seeds or slugs", () => {
      const sets = new Set(
        [0, 1, 2, 3, 4, 5].flatMap((seed) => [
          JSON.stringify(createExampleAnswers(survey, "mypolitics", seed)),
          JSON.stringify(createExampleAnswers(survey, "filozoficzny", seed)),
        ]),
      );

      expect(sets.size).toBeGreaterThan(6);
    });
  });

  describe("given a question without answers", () => {
    it("skips it", () => {
      const [first, ...rest] = survey.questions;

      expect(
        createExampleAnswers(
          { questions: [{ ...first, possibleAnswers: [] }, ...rest] },
          "mypolitics",
          0,
        ).map(({ questionId }) => questionId),
      ).not.toContain(first.id);
    });
  });
});
