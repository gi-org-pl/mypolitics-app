import { describe, expect, it } from "vitest";

import { readProject } from "@/services/api/utils/project/readProject";
import { SurveyLoadStatus } from "@/types/survey";

import {
  legacyEffects,
  legacyQuiz,
  legacyQuizFiles,
  MOCK_IDS,
} from "./legacyQuiz.fixtures";
import { toMockedQuiz } from "./toMockedQuiz";

describe("toMockedQuiz", () => {
  describe("given the files of a quiz of the old site", () => {
    const quiz = toMockedQuiz(legacyQuizFiles);

    it("names its survey and its project", () => {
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
        createdAt: "2021-04-07T10:05:31.069Z",
        totalSolvedSurveys: 0,
        surveys: [
          {
            id: MOCK_IDS.survey,
            title: "Test na kraje testowe",
            algorithm: "default",
            version: null,
            createdAt: "2021-04-07T10:05:31.069Z",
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
        project: { id: MOCK_IDS.project, latestSurveyId: MOCK_IDS.survey },
      });
    });
  });

  describe("given files that do not fit their schemas", () => {
    it("throws", () => {
      expect(() =>
        toMockedQuiz({
          quiz: { ...legacyQuiz, id: "1" },
          effects: legacyEffects,
        }),
      ).toThrow();
      expect(() =>
        toMockedQuiz({ quiz: legacyQuiz, effects: { parties: [] } }),
      ).toThrow();
    });

    it("throws for a quiz that is not written in Polish", () => {
      expect(() =>
        toMockedQuiz({
          quiz: { ...legacyQuiz, supportedLanguages: ["ENGLISH"] },
          effects: legacyEffects,
        }),
      ).toThrow();
    });
  });
});
