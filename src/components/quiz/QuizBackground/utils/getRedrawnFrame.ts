import { QUIZ_BACKGROUND_HEIGHT_HEADROOM } from "@/constants/quiz-background";

import type { QuizBackgroundFrame } from "../QuizBackground.types";

// The frame of a new picture for a band its drawn picture no longer serves.
// A band that grew taller than its picture at the same width has content
// that changes its height (the next example, a module opening) and is likely
// to grow again, so the new picture is drawn taller than the band and the
// band shows its top part. Any other band - a new width, a band that settled
// much shorter, as a layout does while the page loads - is drawn for its
// exact size, as it was before it changed.
export const getRedrawnFrame = (
  drawn: QuizBackgroundFrame,
  measured: QuizBackgroundFrame,
): QuizBackgroundFrame =>
  measured.width === drawn.width && measured.height > drawn.height
    ? {
        ...measured,
        height: Math.ceil(measured.height * QUIZ_BACKGROUND_HEIGHT_HEADROOM),
      }
    : measured;
