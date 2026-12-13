import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { ORIENTATION_ROW_UNVEIL_CLASS_NAME } from "@/constants/orientation-row";

import type { MyQuizDimmedAvatarProps } from "./MyQuizDimmedAvatar.types";

// One orientation of the row under a veil of the card's colour at half
// strength; the veil lifts while the card is pointed at with a mouse or
// focused.
export const MyQuizDimmedAvatar = ({
  orientation,
}: MyQuizDimmedAvatarProps) => (
  <span className="relative block shrink-0 rounded-full">
    <OrientationAvatar
      imageUrl={orientation.imageUrl}
      avatar={orientation.avatar}
      color={orientation.color}
      size="card"
    />
    <span
      data-testid="my-quiz-avatar-veil"
      className={`absolute inset-0 rounded-full bg-(--my-quiz-base) opacity-50 transition-opacity duration-200 motion-reduce:transition-none forced-colors:hidden ${ORIENTATION_ROW_UNVEIL_CLASS_NAME}`}
    />
  </span>
);
