import { describe, expect, it } from "vitest";

import { createResultModule } from "@/utils/vitest/results/createResultModule";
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
          {
            questions: [{ ...first, possibleAnswers: [] }, ...rest],
            axes: [],
            resultModules: [],
          },
          "mypolitics",
          0,
        ).map(({ questionId }) => questionId),
      ).not.toContain(first.id);
    });
  });

  describe("given a quiz whose header names orientations", () => {
    it("leans towards one of them: most answers are its strongest ones", () => {
      const lean = createSurvey({
        questions: survey.questions.map((question) => ({
          ...question,
          possibleAnswers: question.possibleAnswers.map((answer, index) => ({
            ...answer,
            orientationIds: index === 0 ? ["a"] : ["b"],
          })),
        })),
        resultModules: [
          createResultModule("header", "header", { orientationIds: ["a"] }),
        ],
      });
      const answers = Array.from({ length: 20 }, (_, seed) =>
        createExampleAnswers(lean, "mypolitics", seed),
      ).flat();
      const firstAnswers = answers.filter(
        ({ questionId, answerId }) =>
          answerId ===
          lean.questions.find(({ id }) => id === questionId)?.possibleAnswers[0]
            .id,
      );

      expect(firstAnswers.length / answers.length).toBeGreaterThan(0.6);
    });
  });
});
