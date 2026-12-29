import { MOCK_ID_SUFFIXES } from "@/constants/quiz-mocks";
import { quizBundleSchema } from "@/services/api/schemas/quizBundle";
import type { MockedQuiz } from "@/types/quiz-mock";

import { toMockId } from "./toMockId";
import { toMockSectionReplies } from "./toMockSectionReplies";
import { toMockSurveyReply } from "./toMockSurveyReply";

// A quiz the mock serves, from its upload bundle, as the API would send it
// once the bundle is created: the survey and its result sections, and the
// project, which names the survey as its latest and only one. The survey and
// the project are given the identifiers made from the Mongo identifier of the
// quiz on the old site; the survey has the slug, when one is given. A bundle
// that does not fit its schema throws.
export const toMockedQuiz = (
  bundle: unknown,
  legacySurveyId: string,
  slug?: string,
): MockedQuiz => {
  const { project, survey, axes, resultSections, tags } =
    quizBundleSchema.parse(bundle);
  const surveyId = toMockId(legacySurveyId);
  const projectId = toMockId(legacySurveyId, MOCK_ID_SUFFIXES.project);
  const surveyReply = toMockSurveyReply(
    { survey, axes },
    { surveyId, projectId, slug },
  );
  const language = project.defaultLanguage;

  return {
    surveyId,
    projectId,
    survey: { ...surveyReply, tags },
    sections: toMockSectionReplies(resultSections, surveyId, language),
    project: {
      id: projectId,
      name: project.name[language] ?? null,
      latestSurveyId: surveyId,
      createdAt: null,
      totalSolvedSurveys: 0,
      surveys: [
        {
          id: surveyId,
          title: surveyReply.title,
          algorithm: surveyReply.algorithm,
          version: surveyReply.version,
          createdAt: surveyReply.createdAt,
          defaultLanguage: surveyReply.defaultLanguage,
        },
      ],
      defaultLanguage: language,
      supportedLanguages: project.supportedLanguages,
    },
  };
};
