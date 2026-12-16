import type { Orientation } from "@/types/orientation";
import type { Survey } from "@/types/survey";

// The orientations a taker can get as the result of the quiz's archetype
// modules, each once, in the quiz's order: the ones those modules list and
// the gallery shows (not hidden). A quiz without an archetype module, or
// whose archetype lists nothing, has none.
export const getArchetypeOrientations = (
  survey: Pick<Survey, "orientations" | "resultModules">,
): Orientation[] => {
  const listedIds = new Set(
    survey.resultModules
      .filter(({ type }) => type === "archetype")
      .flatMap(({ orientationIds }) => orientationIds),
  );

  return survey.orientations.filter(
    ({ id, isHidden }) => listedIds.has(id) && !isHidden,
  );
};
