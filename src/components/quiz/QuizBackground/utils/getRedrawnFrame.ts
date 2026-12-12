import { QUIZ_BACKGROUND_HEIGHT_HEADROOM } from "@/constants/quiz-background";

import type { QuizBackgroundFrame } from "../QuizBackground.types";

// The frame of a new picture for a band its drawn picture no longer serves.
// At the same width it is the band's content that changed its height, and it
// is likely to change again (the next example, a module opening), so the new
// picture is drawn taller than the band and the band shows its top part. A
// new width is a new layout, drawn for the band's exact size.
export const getRedrawnFrame = (
  drawn: QuizBackgroundFrame,
  measured: QuizBackgroundFrame,
): QuizBackgroundFrame =>
  measured.width === drawn.width
    ? {
        ...measured,
        height: Math.ceil(measured.height * QUIZ_BACKGROUND_HEIGHT_HEADROOM),
      }
    : measured;
