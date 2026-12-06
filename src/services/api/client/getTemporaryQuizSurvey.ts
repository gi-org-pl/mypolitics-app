import { loadTemporaryMockedQuizzes } from "@/services/api/temporary-quiz-data";
import { toMockedQuiz } from "@/services/api/utils/mock/toMockedQuiz";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import { type SurveyLoadResult, SurveyLoadStatus } from "@/types/survey";

// TEMPORARY (#538, removed with the temporary quiz data by #479): the quiz of
// a slug from the data the app holds until the quiz is in the API, read as
// the API would send it, in every build - for its landing page only; it is
// not taken in this app. A slug without such data is a quiz that is not
// found, and data that cannot be read is a quiz that failed to load.
export const getTemporaryQuizSurvey = async (
  slug: string,
  language: string,
): Promise<SurveyLoadResult> => {
  try {
    const sources = await loadTemporaryMockedQuizzes();
    const key = slug.toLowerCase();

    if (!Object.hasOwn(sources, key))
      return { status: SurveyLoadStatus.NotFound };

    const { load, legacySurveyId } = sources[key];
    const quiz = toMockedQuiz(await load(), legacySurveyId);

    return readSurvey(quiz.survey, quiz.sections, quiz.surveyId, language);
  } catch {
    return { status: SurveyLoadStatus.Failed };
  }
};
