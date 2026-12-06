import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";

import type { QuizCardDimmedAvatarProps } from "./QuizCardDimmedAvatar.types";

// One orientation of the row under a veil of the tile's colour at half
// strength; the veil lifts while the tile is pointed at, focused or touched,
// and while the row is lit.
export const QuizCardDimmedAvatar = ({
  orientation,
}: QuizCardDimmedAvatarProps) => (
  <span className="relative block shrink-0 rounded-full">
    <OrientationAvatar
      imageUrl={orientation.imageUrl}
      color={orientation.color}
      size="card"
    />
    <span
      data-testid="quiz-card-avatar-veil"
      className="absolute inset-0 rounded-full bg-(--quiz-card-base) opacity-50 transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0 group-active:opacity-0 group-data-[lit=true]/row:opacity-0 forced-colors:hidden"
    />
  </span>
);
