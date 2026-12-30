import type { OrientationAnswer } from "@/types/module-scene";
import type { ResultSource } from "@/utils/module-scene/resultSourceContext";
import { getResultQuestions } from "@/utils/result-modules/getResultQuestions";

import { getOrientationAnswers } from "./getOrientationAnswers";

// The answers behind one orientation of a result. None where a module is an
// example, or where the result was saved without its answers.
export const getSourceAnswers = (
  source: ResultSource | null,
  orientationId: string,
): OrientationAnswer[] =>
  source?.result.answers.length
    ? getOrientationAnswers(
        source.survey,
        getResultQuestions(source.survey, source.result.answers),
        orientationId,
        source.result.prioritizedCategoryIds,
      )
    : [];
