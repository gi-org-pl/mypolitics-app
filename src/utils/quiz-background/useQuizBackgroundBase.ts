import { useMemo } from "react";

import { getQuizBackgroundBase } from "@/utils/quiz-background/getQuizBackgroundBase";
import { getQuizColors } from "@/utils/quiz-background/getQuizColors";

// The colour a quiz's dark background is laid on, for the given colours: the
// veil and the side fades of an orientation row take it, so the orientations
// sink into the picture.
export const useQuizBackgroundBase = (
  colors: readonly (string | undefined)[],
): string =>
  useMemo(() => getQuizBackgroundBase(getQuizColors(colors), "dark"), [colors]);
