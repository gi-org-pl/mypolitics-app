import type { OrientationAvatarSize } from "@/components/shared/OrientationAvatar/OrientationAvatar.types";
import { ORIENTATION_ROW_SHIFT_CLASS_NAME } from "@/constants/orientation-row";

import type { QuizOrientationRowSize } from "./QuizOrientationRow.types";

// One place to the left: an orientation and the gap after it.
export const SHIFTING_CLASS_NAME = `-translate-x-(--row-step) ${ORIENTATION_ROW_SHIFT_CLASS_NAME}`;

// The size of an orientation and the gap after it, as the row's variables:
// the row is half as tall as an orientation plus the 10 px it lifts by.
export const SIZE_CLASS_NAMES: Record<QuizOrientationRowSize, string> = {
  card: "[--row-gap:8px] [--row-size:36px] md:[--row-gap:10px] md:[--row-size:44px]",
  band: "[--row-gap:8px] [--row-size:40px] md:[--row-gap:12px] md:[--row-size:52px]",
  hero: "[--row-gap:12px] [--row-size:72px] md:[--row-gap:20px] md:[--row-size:88px]",
};

// The avatar size that matches the row's variables.
export const AVATAR_SIZES: Record<
  QuizOrientationRowSize,
  OrientationAvatarSize
> = {
  card: "card",
  band: "band",
  hero: "sample",
};

// The width of the fade at each side, in the colour of the picture.
export const FADE_CLASS_NAMES: Record<QuizOrientationRowSize, string> = {
  card: "w-12 md:w-18",
  band: "w-14 md:w-30",
  hero: "w-14 md:w-30",
};

// The row draws this many orientations, repeated when the quiz has fewer:
// enough to fill the widest card or band past both edges while one place is
// moving. Odd, so one of them stands in the middle.
export const ROW_LENGTHS: Record<QuizOrientationRowSize, number> = {
  card: 21,
  band: 25,
  hero: 17,
};
