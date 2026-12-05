import {
  QUIZ_BACKGROUND_DARK_BASE,
  QUIZ_BACKGROUND_LIGHT_BASE,
  QUIZ_BACKGROUND_MIN_TEXT_CONTRAST,
  QUIZ_BACKGROUND_TEXT_COLORS,
  QUIZ_BACKGROUND_TINT_SHARE,
  QUIZ_BACKGROUND_TINT_STEP,
} from "@/constants/quiz-background";
import type { QuizBackgroundMode } from "@/types/quiz-background";
import { getContrastRatio } from "@/utils/color/getContrastRatio";
import { mixColors } from "@/utils/color/mixColors";

// The colour of a whole band. Light: the tonal band. Dark: the brand's dark
// teal tinted by the quiz's first colour (the owner's decision), with less of
// the colour step by step until white text keeps its contrast on it - and the
// plain dark teal when no share does. With the brand's dark teal even white
// mixed in at 28% keeps 5.5:1, so the steps are a guard for another base.
export const getQuizBackgroundBase = (
  palette: readonly string[],
  mode: QuizBackgroundMode,
): string => {
  if (mode === "light") return QUIZ_BACKGROUND_LIGHT_BASE;

  const [first] = palette;
  const text = QUIZ_BACKGROUND_TEXT_COLORS.dark;
  const isReadable = (color: string) =>
    (getContrastRatio(color, text) ?? 0) >= QUIZ_BACKGROUND_MIN_TEXT_CONTRAST;

  if (first === undefined) return QUIZ_BACKGROUND_DARK_BASE;

  const steps = Math.round(
    QUIZ_BACKGROUND_TINT_SHARE / QUIZ_BACKGROUND_TINT_STEP,
  );

  for (let step = 0; step < steps; step += 1) {
    const share = QUIZ_BACKGROUND_TINT_SHARE - step * QUIZ_BACKGROUND_TINT_STEP;
    const tinted = mixColors(QUIZ_BACKGROUND_DARK_BASE, first, share);

    if (tinted !== undefined && isReadable(tinted)) return tinted;
  }

  return QUIZ_BACKGROUND_DARK_BASE;
};
