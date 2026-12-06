import type { OrientationAvatarSize } from "@/components/shared/OrientationAvatar/OrientationAvatar.types";
import { ORIENTATION_ROW_SHIFT_CLASS_NAME } from "@/constants/orientation-row";
import type { OrientationRowShift } from "@/types/orientation-row";

import type { QuizThumbnailSize } from "./QuizThumbnail.types";

// The thumbnail shows one orientation and the next one, which slides in.
export const QUIZ_THUMBNAIL_LENGTH = 2;

// A thumbnail that does not move: on its first orientation.
export const RESTING_SHIFT: OrientationRowShift = {
  offset: 0,
  isShifting: false,
  isLit: false,
};

// The box of the picture, and of each cell of its track.
export const BOX_CLASS_NAMES: Record<QuizThumbnailSize, string> = {
  row: "size-16 rounded-[14px]",
  small: "size-11 rounded-xl",
};

export const CELL_CLASS_NAMES: Record<QuizThumbnailSize, string> = {
  row: "size-16",
  small: "size-11",
};

export const AVATAR_SIZES: Record<QuizThumbnailSize, OrientationAvatarSize> = {
  row: "thumbnail",
  small: "smallThumbnail",
};

// The first letter of a quiz without orientations.
export const LETTER_CLASS_NAMES: Record<QuizThumbnailSize, string> = {
  row: "text-2xl",
  small: "text-lg",
};

// One cell of the thumbnail to the left.
export const SLIDING_CLASS_NAMES: Record<QuizThumbnailSize, string> = {
  row: `-translate-x-16 ${ORIENTATION_ROW_SHIFT_CLASS_NAME}`,
  small: `-translate-x-11 ${ORIENTATION_ROW_SHIFT_CLASS_NAME}`,
};
