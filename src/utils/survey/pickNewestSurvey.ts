import type { Survey } from "@/types/survey";

// The day a quiz was made, as a number; a quiz without a readable day counts
// as older than any other.
const getTime = ({ createdAt = "" }: Survey): number =>
  Date.parse(createdAt) || 0;

// The quiz made last. Of two made at the same moment the one with the lower
// identifier, so that everybody is given the same one.
export const pickNewestSurvey = (
  surveys: readonly Survey[],
): Survey | undefined =>
  [...surveys].sort(
    (first, second) =>
      getTime(second) - getTime(first) || (first.id < second.id ? -1 : 1),
  )[0];
