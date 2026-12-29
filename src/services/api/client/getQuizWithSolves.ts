import { QUIZ_EXTRAS_TIMEOUT_MS } from "@/constants/api";
import type { ApiRequestOptions } from "@/types/api";
import { type SurveyLoadResult, SurveyLoadStatus } from "@/types/survey";

import { getProject } from "./getProject";
import { getQuiz } from "./getQuiz";

// The quiz at an address of the app (`getQuiz`) with the number of times it
// was solved, which the API keeps with the project of the quiz: it is asked
// for unless the quiz came through its project. A count that cannot be read
// in time is left out.
export const getQuizWithSolves = async (
  address: string,
  language: string,
  options?: ApiRequestOptions,
): Promise<SurveyLoadResult> => {
  const quiz = await getQuiz(address, language, options);

  if (
    quiz.status !== SurveyLoadStatus.Ready ||
    quiz.survey.totalSolvedSurveys !== undefined ||
    quiz.survey.projectId === undefined
  ) {
    return quiz;
  }

  const project = await getProject(quiz.survey.projectId, {
    ...options,
    timeoutMs: QUIZ_EXTRAS_TIMEOUT_MS,
  });

  return project.status === SurveyLoadStatus.Ready
    ? {
        ...quiz,
        survey: {
          ...quiz.survey,
          totalSolvedSurveys: project.project.totalSolvedSurveys,
        },
      }
    : quiz;
};
