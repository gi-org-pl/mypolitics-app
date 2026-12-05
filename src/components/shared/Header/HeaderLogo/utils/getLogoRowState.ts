import { easeInOutCubic } from "@/utils/motion/easeInOutCubic";

import {
  LOGO_BEATS,
  LOGO_FAMILY_QUIZ_SHARE,
  LOGO_ROW_DELAY_MS,
  LOGO_ROWS,
} from "../HeaderLogo.constants";
import type { LogoRowState } from "../HeaderLogo.types";

// Where the gap of a bar is, and how far its colours are from the blue
// family to the quiz family, a given time after the animation started. Each
// bar plays the beats a row delay after the bar above it. Within a beat the
// gap and the colours ease together from where the beat before left them to
// the beat's place and family, so a colour changes as smoothly as the gap
// moves. Before the start and after the end the bar is as it is at rest.
export const getLogoRowState = (
  rowIndex: number,
  elapsedMs: number,
): LogoRowState => {
  const row = LOGO_ROWS[rowIndex];
  const rowElapsedMs = elapsedMs - rowIndex * LOGO_ROW_DELAY_MS;

  return LOGO_BEATS.reduce<LogoRowState>(
    (state, beat) => {
      if (rowElapsedMs < beat.startMs) return state;

      const share = (rowElapsedMs - beat.startMs) / beat.durationMs;
      const eased = easeInOutCubic(share);
      const ease = (from: number, to: number) =>
        share >= 1 ? to : from + (to - from) * eased;

      return {
        gapStart: ease(state.gapStart, beat.gapByRow[rowIndex]),
        quizShare: ease(state.quizShare, LOGO_FAMILY_QUIZ_SHARE[beat.family]),
      };
    },
    { gapStart: row.gapAtRest, quizShare: LOGO_FAMILY_QUIZ_SHARE.blue },
  );
};
