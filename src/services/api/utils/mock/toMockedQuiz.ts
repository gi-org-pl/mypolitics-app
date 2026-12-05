import {
  legacyEffectsSchema,
  legacyQuizSchema,
} from "@/services/api/schemas/legacyQuiz";
import type { LegacyQuizFiles, MockedQuiz } from "@/types/quiz-mock";

import { toMockSurvey } from "./toMockSurvey";

// A quiz of the old site in the API's shapes: its survey, and the project the
// API would keep it in, which names it as its latest and only survey. Files
// that do not fit their schemas throw.
export const toMockedQuiz = ({
  quiz,
  effects,
}: LegacyQuizFiles): MockedQuiz => {
  const survey = toMockSurvey(
    legacyQuizSchema.parse(quiz),
    legacyEffectsSchema.parse(effects),
  );

  return {
    surveyId: survey.id,
    projectId: survey.projectId,
    survey,
    project: {
      id: survey.projectId,
      name: survey.title,
      latestSurveyId: survey.id,
      createdAt: survey.createdAt,
      totalSolvedSurveys: 0,
      surveys: [
        {
          id: survey.id,
          title: survey.title,
          algorithm: survey.algorithm,
          version: survey.version,
          createdAt: survey.createdAt,
          defaultLanguage: survey.defaultLanguage,
        },
      ],
      defaultLanguage: survey.defaultLanguage,
      supportedLanguages: survey.supportedLanguages,
    },
  };
};
