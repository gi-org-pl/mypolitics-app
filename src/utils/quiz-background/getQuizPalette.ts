import { QUIZ_BACKGROUND_FALLBACK_PALETTE } from "@/constants/quiz-background";
import { getFnv1aHash } from "@/utils/text/getFnv1aHash";

import { getQuizColors } from "./getQuizColors";

// The palette of a quiz's background: the quiz's own colours
// (`getQuizColors`), or - for a quiz with none - the brand's family, rotated
// by the hash of its slug.
export const getQuizPalette = (
  slug: string,
  colors: readonly (string | undefined)[],
): string[] => {
  const quizColors = getQuizColors(colors);

  if (quizColors.length > 0) return quizColors;

  const shift = getFnv1aHash(slug) % QUIZ_BACKGROUND_FALLBACK_PALETTE.length;

  return [
    ...QUIZ_BACKGROUND_FALLBACK_PALETTE.slice(shift),
    ...QUIZ_BACKGROUND_FALLBACK_PALETTE.slice(0, shift),
  ];
};
