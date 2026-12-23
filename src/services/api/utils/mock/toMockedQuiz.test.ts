import { describe, expect, it } from "vitest";

import { resultModuleResponseSchema } from "@/services/api/schemas/resultModule";
import { readProject } from "@/services/api/utils/project/readProject";
import {
  LEGACY_IDS,
  MOCK_IDS,
} from "@/services/api/utils/quiz-bundle/legacyQuiz.fixtures";
import { SurveyLoadStatus } from "@/types/survey";

import { MOCK_SECTION_IDS, quizBundle } from "./quizBundle.fixtures";
import { toMockedQuiz } from "./toMockedQuiz";

describe("toMockedQuiz", () => {
  describe("given the upload bundle of a quiz and its identifier on the old site", () => {
    const quiz = toMockedQuiz(quizBundle, LEGACY_IDS.survey);

    it("names its survey and its project after the identifier", () => {
      expect(quiz.surveyId).toBe(MOCK_IDS.survey);
      expect(quiz.projectId).toBe(MOCK_IDS.project);
      expect(quiz.survey.id).toBe(MOCK_IDS.survey);
      expect(quiz.survey.projectId).toBe(MOCK_IDS.project);
    });

    it("has the project as the API sends it, with the survey as its latest and only one", () => {
      expect(quiz.project).toEqual({
        id: MOCK_IDS.project,
        name: "Test na kraje testowe",
        latestSurveyId: MOCK_IDS.survey,
        createdAt: null,
        totalSolvedSurveys: 0,
        surveys: [
          {
            id: MOCK_IDS.survey,
            title: "Test na kraje testowe",
            algorithm: "default",
            version: null,
            createdAt: null,
            defaultLanguage: "pl",
          },
        ],
        defaultLanguage: "pl",
        supportedLanguages: ["pl"],
      });
    });

    it("has a project the app reads", () => {
      expect(readProject(quiz.project, MOCK_IDS.project)).toEqual({
        status: SurveyLoadStatus.Ready,
        project: {
          id: MOCK_IDS.project,
          latestSurveyId: MOCK_IDS.survey,
          totalSolvedSurveys: 0,
        },
      });
    });

    it("has the result sections of the bundle, in Polish, as the app reads them", () => {
      expect(quiz.sections.map(({ id }) => id)).toEqual(MOCK_SECTION_IDS);
      for (const section of quiz.sections) {
        expect(resultModuleResponseSchema.safeParse(section).success).toBe(
          true,
        );
      }
    });
  });

  describe("given a bundle with tags", () => {
    it("has them on its survey", () => {
      const tags = ["politics", "funding-fm"];

      expect(
        toMockedQuiz({ ...quizBundle, tags }, LEGACY_IDS.survey).survey.tags,
      ).toEqual(tags);
    });
  });

  describe("given a project with no name in the quiz's language", () => {
    it("has a project with no name", () => {
      expect(
        toMockedQuiz(
          {
            ...quizBundle,
            project: { ...quizBundle.project, name: { en: "Test" } },
          },
          LEGACY_IDS.survey,
        ).project.name,
      ).toBeNull();
    });
  });

  describe("given a bundle that does not fit its schema", () => {
    it("throws", () => {
      expect(() =>
        toMockedQuiz({ ...quizBundle, project: null }, LEGACY_IDS.survey),
      ).toThrow();
      expect(() =>
        toMockedQuiz(
          { ...quizBundle, survey: { ...quizBundle.survey, id: "1" } },
          LEGACY_IDS.survey,
        ),
      ).toThrow();
    });
  });
});
