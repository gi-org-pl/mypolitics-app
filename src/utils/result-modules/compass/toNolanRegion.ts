import type { PlanePoint } from "@/types/compass";
import type { QuizResult } from "@/types/results";
import type { Survey } from "@/types/survey";
import { getCompassRegion } from "@/utils/compass/region/getCompassRegion";
import { getResultQuestions } from "@/utils/result-modules/getResultQuestions";

// The uncertainty region of a result's compass position, for the compass
// module, computed once when the result is resolved. The survey's axes are
// the module's own. A saved result seeds the draws with its identifier, so
// it always gets the same region; a result that is not saved (an example, a
// sample of the editor) with its answers. Null when the map draws the
// standard halo instead: no answers, no compass, or a region smaller than
// the halo.
export const toNolanRegion = (
  survey: Pick<Survey, "orientations" | "categories" | "axes" | "questions">,
  result: QuizResult,
): PlanePoint[] | null => {
  if (result.answers.length === 0) return null;

  const seed =
    result.id ??
    result.answers
      .map(({ questionId, answerId }) => `${questionId}:${answerId}`)
      .join(",");

  return getCompassRegion(
    survey,
    getResultQuestions(survey, result.answers),
    result.prioritizedCategoryIds ?? [],
    seed,
  );
};
