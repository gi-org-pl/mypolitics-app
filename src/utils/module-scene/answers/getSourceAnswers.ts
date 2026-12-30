import type { OrientationAnswer } from "@/types/module-scene";
import type { ResultSource } from "@/utils/module-scene/resultSourceContext";
import { getResultQuestions } from "@/utils/result-modules/getResultQuestions";

import { getOrientationAnswers } from "./getOrientationAnswers";

// The answers behind one orientation of a result. None where a module is an
// example, or where the result was saved without its answers. Inside one
// category only its questions count, with no category prioritised, as in the
// scores of a category.
export const getSourceAnswers = (
  source: ResultSource | null,
  orientationId: string,
  categoryId?: string,
): OrientationAnswer[] => {
  if (!source?.result.answers.length) return [];

  const { survey, result } = source;
  const questions = getResultQuestions(survey, result.answers);

  return categoryId === undefined
    ? getOrientationAnswers(
        survey,
        questions,
        orientationId,
        result.prioritizedCategoryIds,
      )
    : getOrientationAnswers(
        survey,
        questions.filter(({ question }) => question.categoryId === categoryId),
        orientationId,
      );
};
