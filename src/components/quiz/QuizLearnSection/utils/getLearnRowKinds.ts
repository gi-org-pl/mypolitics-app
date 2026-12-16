import type { Survey } from "@/types/survey";

import type { QuizLearnRowKind } from "../QuizLearnSection.types";
import { getArchetypeOrientations } from "./getArchetypeOrientations";

// The rows a quiz's result has, in order: the map when it has a compass, the
// identity when an archetype module lists something a taker can get, a
// ranking when its result is a ranking and nothing of those two, and always
// the comparison with friends.
export const getLearnRowKinds = (
  survey: Pick<Survey, "orientations" | "resultModules">,
): QuizLearnRowKind[] => {
  const types = new Set(survey.resultModules.map(({ type }) => type));
  const kinds: QuizLearnRowKind[] = [];

  if (types.has("nolan_chart")) kinds.push("map");
  if (getArchetypeOrientations(survey).length > 0) kinds.push("identity");
  if (kinds.length === 0 && types.has("horizontal_bar")) kinds.push("ranking");

  return [...kinds, "comparison"];
};
