import { getQuiz } from "@/services/api/client/getQuiz";
import type { SurveyLoadState } from "@/types/survey";
import { isQuizAddress } from "@/utils/quiz-slugs/isQuizAddress";

import { toPublishedQuizLoad } from "./toPublishedQuizLoad";
import { useSurvey } from "./useSurvey";

// The quiz the questionnaire at /surveys/:slug is taken in, read from the API
// by the slug or the identifier in the address (`getQuiz`). An address that
// can name no quiz (`isQuizAddress`) is not asked for: it is not found. So is
// a quiz that is not published (`toPublishedQuizLoad`).
export const useQuizSurvey = (
  slug?: string,
): { load: SurveyLoadState; retry: () => void } => {
  const { load, retry } = useSurvey(
    slug !== undefined && isQuizAddress(slug) ? slug : undefined,
    getQuiz,
  );

  return { load: toPublishedQuizLoad(load), retry };
};
