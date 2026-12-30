import type { Orientation } from "@/types/orientation";
import type { ResolutionContext } from "@/types/results";
import { getResultQuestions } from "@/utils/result-modules/getResultQuestions";
import { getOrientationIds } from "@/utils/running-state/orientations/getOrientationIds";
import { isTraitUnlocked } from "@/utils/running-state/orientations/isTraitUnlocked";

import { getScoredTraitIds } from "./getScoredTraitIds";

// The identifiers of the traits that are earned, in the order given: the
// ones that scored all they could in the whole quiz, by the rule that unlocks
// a trait mid-quiz. A result without answers is read from its scores; nothing
// when those cannot tell either.
export const getEarnedTraitIds = (
  traits: readonly Orientation[],
  { survey, result }: Pick<ResolutionContext, "survey" | "result">,
): string[] | undefined => {
  const traitIds = traits.map(({ id }) => id);

  if (result.answers.length === 0)
    return getScoredTraitIds(traitIds, result.scores);

  const questions = getResultQuestions(survey, result.answers);
  const orientationIds = getOrientationIds(survey);

  return traitIds.filter((id) =>
    isTraitUnlocked(id, survey, questions, orientationIds),
  );
};
