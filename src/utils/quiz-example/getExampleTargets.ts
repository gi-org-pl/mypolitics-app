import type { Survey } from "@/types/survey";

// The module types whose orientations can lead a result, in the order the
// header is preferred to the others.
const LEADING_TYPES = ["header", "archetype", "horizontal_bar"] as const;

// The orientations an example's answers may lean towards: those of the
// module that names what leads a result - the header, or else the first
// identities or ranking of the quiz. None for a quiz with no such module.
export const getExampleTargets = (
  survey: Pick<Survey, "resultModules">,
): string[] => {
  for (const type of LEADING_TYPES) {
    const module = survey.resultModules.find((record) => record.type === type);

    if (module !== undefined && module.orientationIds.length > 0) {
      return module.orientationIds;
    }
  }

  return [];
};
