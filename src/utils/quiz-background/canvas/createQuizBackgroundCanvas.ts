import {
  QUIZ_BACKGROUND_ACCENT_COUNT,
  QUIZ_BACKGROUND_FADE_UNITS,
  QUIZ_BACKGROUND_GAIN,
  QUIZ_BACKGROUND_LIMITS,
  QUIZ_BACKGROUND_MUTED_STRENGTH,
  QUIZ_BACKGROUND_NEAR_SHARE,
  QUIZ_BACKGROUND_QUIET_STRENGTH,
  QUIZ_BACKGROUND_TEXT_COLORS,
  QUIZ_BACKGROUND_TEXT_CONTRAST_RESERVE,
  QUIZ_BACKGROUND_TONE,
  QUIZ_BACKGROUND_TONE_CAP,
  QUIZ_BACKGROUND_TONE_FACTOR,
  QUIZ_BACKGROUND_UNIT_LONG_SHARE,
  QUIZ_BACKGROUND_UNIT_SHORT_SHARE,
} from "@/constants/quiz-background";
import type {
  QuizBackgroundCanvas,
  QuizBackgroundMode,
  QuizBackgroundPoint,
  QuizBackgroundRect,
} from "@/types/quiz-background";
import { mixColors } from "@/utils/color/mixColors";

import { getBackgroundFocus } from "./getBackgroundFocus";
import { getDistanceToRect } from "./getDistanceToRect";
import { getShareWithinLimits } from "./getShareWithinLimits";

// The slots of the palette repeat every five shapes: the first, third and
// fifth take the accents, the others are tonal.
const SLOT_COUNT = 5;

// What every style draws with. A colour is never transparent: it is mixed
// into the base, so every contrast can be computed. How much of it is mixed
// in depends on where the shape stands - the full strength, scaled by the
// gain and kept within the far limit, away from the text; within the zone
// limit and the near cap at the text; eased between the two over the fade.
// The intensity scales what is mixed in, after every limit, so a fainter
// picture keeps its shapes and only stands closer to the base.
export const createQuizBackgroundCanvas = ({
  width,
  height,
  base,
  palette,
  safe,
  mode,
  intensity = 1,
  random,
}: {
  width: number;
  height: number;
  base: string;
  palette: readonly string[];
  safe?: QuizBackgroundRect;
  mode: QuizBackgroundMode;
  intensity?: number;
  random: () => number;
}): QuizBackgroundCanvas => {
  const unit = Math.max(
    Math.min(width, height) * QUIZ_BACKGROUND_UNIT_SHORT_SHARE,
    Math.max(width, height) * QUIZ_BACKGROUND_UNIT_LONG_SHARE,
  );
  const text = QUIZ_BACKGROUND_TEXT_COLORS[mode];
  const limits = QUIZ_BACKGROUND_LIMITS[mode];
  const fade = QUIZ_BACKGROUND_FADE_UNITS * unit;
  const accents = palette.slice(0, QUIZ_BACKGROUND_ACCENT_COUNT);
  const shares = new Map<string, number>();

  const getShare = (color: string, maxRatio: number): number => {
    const key = `${color}:${maxRatio}`;
    const known = shares.get(key);

    if (known !== undefined) return known;

    const share = getShareWithinLimits({
      base,
      color,
      maxRatio,
      text,
      minTextContrast: QUIZ_BACKGROUND_TEXT_CONTRAST_RESERVE,
    });

    shares.set(key, share);

    return share;
  };

  const tint = (
    color: string,
    strength: number,
    point: QuizBackgroundPoint,
    radius = 0,
  ): string => {
    const isTone = color === QUIZ_BACKGROUND_TONE;
    const used = isTone ? text : color;
    const wanted =
      (isTone
        ? Math.min(
            strength * QUIZ_BACKGROUND_TONE_FACTOR,
            QUIZ_BACKGROUND_TONE_CAP,
          )
        : strength) * QUIZ_BACKGROUND_GAIN;
    const far = Math.min(wanted, getShare(used, limits.far));
    const near = Math.min(
      wanted,
      getShare(used, limits.zone),
      QUIZ_BACKGROUND_NEAR_SHARE,
    );
    const distance = Math.max(0, getDistanceToRect(point, safe) - radius);
    const progress = Math.min(1, distance / fade);
    const eased = progress * progress * (3 - 2 * progress);

    return (
      mixColors(base, used, (near + (far - near) * eased) * intensity) ?? base
    );
  };

  const colorAt = (index: number): string => {
    const slot = ((index % SLOT_COUNT) + SLOT_COUNT) % SLOT_COUNT;

    if (slot === 0) return accents[0];
    if (slot === 2) return accents[1 % accents.length];
    if (slot === 4 && accents[2] !== undefined) return accents[2];

    return QUIZ_BACKGROUND_TONE;
  };

  return {
    width,
    height,
    unit,
    diagonal: Math.hypot(width, height),
    base,
    focus: getBackgroundFocus(width, height, safe),
    random,
    tint,
    colorAt,
    quiet: (point, radius) =>
      tint(QUIZ_BACKGROUND_TONE, QUIZ_BACKGROUND_QUIET_STRENGTH, point, radius),
    muted: (point, radius) =>
      tint(QUIZ_BACKGROUND_TONE, QUIZ_BACKGROUND_MUTED_STRENGTH, point, radius),
  };
};
