import {
  QUIZ_BACKGROUND_MIN_SHOWN_SHARE,
  QUIZ_BACKGROUND_SAFE_MARGIN,
} from "@/constants/quiz-background";
import type { QuizBackgroundRect } from "@/types/quiz-background";

import type { QuizBackgroundFrame } from "../QuizBackground.types";

// Whether the text zone moved less than its own margin on every edge: the
// margin around the text absorbs such a shift.
const isSameZone = (
  drawn: QuizBackgroundRect | undefined,
  measured: QuizBackgroundRect | undefined,
): boolean => {
  if (drawn === undefined || measured === undefined) {
    return drawn === measured;
  }

  return [
    [drawn.x, measured.x],
    [drawn.y, measured.y],
    [drawn.x + drawn.width, measured.x + measured.width],
    [drawn.y + drawn.height, measured.y + measured.height],
  ].every(
    ([before, after]) =>
      Math.abs(after - before) <= QUIZ_BACKGROUND_SAFE_MARGIN,
  );
};

// Whether the picture drawn for one frame still serves a band measured
// anew: the same width, a height the picture still covers and fills for the
// most part, and the text where the picture is calm. Such a band shows more
// or less of the same picture, which is neither redrawn nor rescaled.
export const isFrameKept = (
  drawn: QuizBackgroundFrame,
  measured: QuizBackgroundFrame,
): boolean =>
  measured.width === drawn.width &&
  measured.height <= drawn.height &&
  measured.height >= drawn.height * QUIZ_BACKGROUND_MIN_SHOWN_SHARE &&
  isSameZone(drawn.safe, measured.safe);
