import type { Survey } from "@/types/survey";

import type { QuizLearnRowKind } from "../QuizLearnSection.types";

// The rows a quiz's result has, in order: the map when it has a compass, the
// identity when it has identities, a ranking when its result is a ranking and
// nothing of those two, and always the comparison with friends.
export const getLearnRowKinds = (
  survey: Pick<Survey, "resultModules">,
): QuizLearnRowKind[] => {
  const types = new Set(survey.resultModules.map(({ type }) => type));
  const kinds: QuizLearnRowKind[] = [];

  if (types.has("nolan_chart")) kinds.push("map");
  if (types.has("archetype")) kinds.push("identity");
  if (kinds.length === 0 && types.has("horizontal_bar")) kinds.push("ranking");

  return [...kinds, "comparison"];
};
