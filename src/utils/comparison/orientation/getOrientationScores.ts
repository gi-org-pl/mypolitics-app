import { EMPTY_SCORE_TOTAL } from "@/constants/checkpoint";
import type { ScoreTotal } from "@/types/checkpoint";
import type { Survey } from "@/types/survey";
import { getOrientationIds } from "@/utils/running-state/orientations/getOrientationIds";
import { addScoreTotals } from "@/utils/running-state/scores/addScoreTotals";
import { getQuestionMultiplier } from "@/utils/running-state/scores/getQuestionMultiplier";
import { getQuestionScores } from "@/utils/running-state/scores/getQuestionScores";

import { getListingAnswers } from "./getListingAnswers";

// The points and maximum every orientation of the quiz gets from the answers
// of one orientation, as if it had taken the quiz: the arithmetic of the
// quiz (getQuestionScores, no category prioritised) over the questions it has
// an answer to - of one category only when a category is given, as
// getCategoryScores does for a taker. Modules grouped by category take an
// orientation's scores from here, not from its answers, so that they count
// the same way as the rest. A question it has no answer to is left out - it is not
// counted as skipped. Where several answers of a question list it, each adds
// its points with the weight 1/k, so the question gives the average of what
// those answers give.
export const getOrientationScores = (
  survey: Pick<Survey, "orientations" | "categories" | "questions">,
  orientationId: string,
  categoryId?: string,
): Record<string, ScoreTotal> => {
  const orientationIds = getOrientationIds(survey);
  const totals = new Map<string, ScoreTotal>();

  for (const question of survey.questions) {
    if (categoryId !== undefined && question.categoryId !== categoryId) {
      continue;
    }

    const answers = getListingAnswers(question, orientationId);
    const multiplier = getQuestionMultiplier(question, survey.categories, []);

    for (const answer of answers) {
      const added = getQuestionScores(
        { question, answer },
        multiplier,
        orientationIds,
      );

      for (const [id, score] of Object.entries(added)) {
        totals.set(
          id,
          addScoreTotals(totals.get(id) ?? EMPTY_SCORE_TOTAL, {
            points: score.points / answers.length,
            maximum: score.maximum / answers.length,
          }),
        );
      }
    }
  }

  return Object.fromEntries(totals);
};
