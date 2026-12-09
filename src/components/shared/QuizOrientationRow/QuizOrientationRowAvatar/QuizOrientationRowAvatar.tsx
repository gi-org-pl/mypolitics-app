import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { ORIENTATION_ROW_UNVEIL_CLASS_NAME } from "@/constants/orientation-row";

import type { QuizOrientationRowAvatarProps } from "./QuizOrientationRowAvatar.types";

// One orientation of the row under a veil of the picture's colour at half
// strength; the veil lifts while the parent is pointed at with a mouse or
// focused, and while the row is lit.
export const QuizOrientationRowAvatar = ({
  orientation,
  size,
}: QuizOrientationRowAvatarProps) => (
  <span className="relative block shrink-0 rounded-full">
    <OrientationAvatar
      imageUrl={orientation.imageUrl}
      color={orientation.color}
      size={size}
      isLazy
    />
    <span
      data-testid="quiz-orientation-veil"
      className={`absolute inset-0 rounded-full bg-(--orientation-row-base) opacity-50 transition-opacity duration-200 group-data-[lit=true]/row:opacity-0 motion-reduce:transition-none forced-colors:hidden ${ORIENTATION_ROW_UNVEIL_CLASS_NAME}`}
    />
  </span>
);
