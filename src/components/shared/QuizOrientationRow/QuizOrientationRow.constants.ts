import type { OrientationAvatarSize } from "@/components/shared/OrientationAvatar/OrientationAvatar.types";
import { ORIENTATION_ROW_SHIFT_CLASS_NAME } from "@/constants/orientation-row";

import type { OrientationRowSize } from "@/types/orientation-row";

// One place to the left: an orientation and the gap after it.
export const SHIFTING_CLASS_NAME = `-translate-x-(--row-step) ${ORIENTATION_ROW_SHIFT_CLASS_NAME}`;

// The avatar size that matches the row's variables.
export const AVATAR_SIZES: Record<OrientationRowSize, OrientationAvatarSize> = {
  card: "card",
  band: "band",
  hero: "sample",
};

// The width of the fade at each side, in the colour of the picture.
export const FADE_CLASS_NAMES: Record<OrientationRowSize, string> = {
  card: "w-12 md:w-18",
  band: "w-14 md:w-30",
  hero: "w-14 md:w-30",
};

// The row draws this many orientations, repeated when the quiz has fewer:
// enough to fill the widest card or band past both edges while one place is
// moving. Odd, so one of them stands in the middle.
export const ROW_LENGTHS: Record<OrientationRowSize, number> = {
  card: 21,
  band: 25,
  hero: 17,
};
