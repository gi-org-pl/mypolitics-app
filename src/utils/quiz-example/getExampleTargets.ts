import type { Survey } from "@/types/survey";

import { getRarestOrientation } from "./getRarestOrientation";

// The module types whose orientations can lead a result, in the order the
// header is preferred to the others.
const LEADING_TYPES = ["header", "archetype", "horizontal_bar"] as const;

// The orientations an example's answers may lean towards: those of the
// module that names what leads a result - the header, or else the first
// identities or ranking of the quiz. For a quiz whose result is one bar, the
// end of the bar that is harder to get, so that the example of a quiz that
// checks knowledge is a good result. None for any other quiz.
export const getExampleTargets = (
  survey: Pick<Survey, "axes" | "questions" | "resultModules">,
): string[] => {
  for (const type of LEADING_TYPES) {
    const module = survey.resultModules.find((record) => record.type === type);

    if (module !== undefined && module.orientationIds.length > 0) {
      return module.orientationIds;
    }
  }

  const bar = survey.resultModules.find(
    ({ type }) => type === "single_axis" || type === "double_axis",
  );
  const axis = survey.axes.find(({ id }) => bar?.axisIds.includes(id));
  const target = getRarestOrientation(
    [
      ...(bar?.orientationIds ?? []),
      ...(axis?.positiveOrientationIds ?? []),
      ...(axis?.negativeOrientationIds ?? []),
    ],
    survey.questions,
  );

  return target === undefined ? [] : [target];
};
