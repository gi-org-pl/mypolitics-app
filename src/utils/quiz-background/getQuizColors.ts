import { QUIZ_BACKGROUND_EXCLUDED_COLORS } from "@/constants/quiz-background";
import { toLongHex } from "@/utils/color/toLongHex";

// The quiz's own colours: those of its orientations, in the quiz's order,
// each once, as upper-case 6-digit hex, without white, black and colours
// that are not hex. Empty for a quiz without any.
export const getQuizColors = (
  colors: readonly (string | undefined)[],
): string[] => {
  const quizColors: string[] = [];

  for (const color of colors) {
    const hex = toLongHex(color)?.toUpperCase();

    if (
      hex !== undefined &&
      !QUIZ_BACKGROUND_EXCLUDED_COLORS.includes(hex) &&
      !quizColors.includes(hex)
    ) {
      quizColors.push(hex);
    }
  }

  return quizColors;
};
