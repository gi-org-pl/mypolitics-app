import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";

import type { MyQuizDimmedAvatarProps } from "./MyQuizDimmedAvatar.types";

// One orientation of the row under a veil of the card's colour at half
// strength; the veil lifts while the card is pointed at or focused.
export const MyQuizDimmedAvatar = ({
  orientation,
}: MyQuizDimmedAvatarProps) => (
  <span className="relative block shrink-0 rounded-full">
    <OrientationAvatar
      imageUrl={orientation.imageUrl}
      color={orientation.color}
      size="card"
    />
    <span
      data-testid="my-quiz-avatar-veil"
      className="absolute inset-0 rounded-full bg-(--my-quiz-base) opacity-50 transition-opacity duration-200 group-hover:opacity-0 group-has-focus-visible:opacity-0 motion-reduce:transition-none forced-colors:hidden"
    />
  </span>
);
