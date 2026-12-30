import { getQuizWithSolves } from "@/services/api/client/getQuizWithSolves";
import type { QuizStart } from "@/types/quiz-landing";
import { type SurveyLoadState, SurveyLoadStatus } from "@/types/survey";
import { getQuizAddress } from "@/utils/quiz-slugs/getQuizAddress";
import { isQuizAddress } from "@/utils/quiz-slugs/isQuizAddress";

import { isQuizMigrated } from "./isQuizMigrated";
import { useSurvey } from "./useSurvey";

// What the landing page of a slug shows, and where its start leads: a quiz of
// the API, read by the slug or the identifier in the address (`getQuiz`). Its
// address is its main slug, or its identifier while it has none, and it is
// taken in the questionnaire at that address; a quiz with nothing to answer
// (`isQuizMigrated`) has no start. An address that can name no quiz
// (`isQuizAddress`) is not asked for, and is not found.
export const useQuizLanding = (
  slug: string,
): {
  load: SurveyLoadState;
  retry: () => void;
  start?: QuizStart;
  address?: string; // of the quiz, once it is read
} => {
  const { load, retry } = useSurvey(
    isQuizAddress(slug) ? slug : undefined,
    getQuizWithSolves,
  );

  if (load.status !== SurveyLoadStatus.Ready) return { load, retry };

  const address = getQuizAddress(load.survey);

  return {
    load,
    retry,
    address,
    start:
      isQuizMigrated(load) === true
        ? { slug: address ?? slug, projectId: load.survey.projectId }
        : undefined,
  };
};
