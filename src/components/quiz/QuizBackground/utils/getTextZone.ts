import { QUIZ_BACKGROUND_SAFE_MARGIN } from "@/constants/quiz-background";
import type { QuizBackgroundRect } from "@/types/quiz-background";

// The zone of a band's text inside the band: the text's box, relative to the
// band, with the margin around it.
export const getTextZone = (
  band: Pick<DOMRect, "left" | "top">,
  text: Pick<DOMRect, "left" | "top" | "width" | "height">,
): QuizBackgroundRect => ({
  x: text.left - band.left - QUIZ_BACKGROUND_SAFE_MARGIN,
  y: text.top - band.top - QUIZ_BACKGROUND_SAFE_MARGIN,
  width: text.width + 2 * QUIZ_BACKGROUND_SAFE_MARGIN,
  height: text.height + 2 * QUIZ_BACKGROUND_SAFE_MARGIN,
});
