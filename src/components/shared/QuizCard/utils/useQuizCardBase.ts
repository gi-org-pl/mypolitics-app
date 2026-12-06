import { useMemo } from "react";

import { getQuizBackgroundBase } from "@/utils/quiz-background/getQuizBackgroundBase";
import { getQuizColors } from "@/utils/quiz-background/getQuizColors";

// The colour the quiz's dark background is laid on: the row's veil and its
// side fades take it, so the orientations sink into the picture.
export const useQuizCardBase = (colors: readonly string[]): string =>
  useMemo(() => getQuizBackgroundBase(getQuizColors(colors), "dark"), [colors]);
