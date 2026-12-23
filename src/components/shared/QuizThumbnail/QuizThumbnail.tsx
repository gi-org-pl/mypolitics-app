import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { getOrientationWindow } from "@/utils/orientation-row/getOrientationWindow";

import {
  AVATAR_SIZES,
  BOX_CLASS_NAMES,
  CELL_CLASS_NAMES,
  LETTER_CLASS_NAMES,
  QUIZ_THUMBNAIL_LENGTH,
  RESTING_SHIFT,
  SLIDING_CLASS_NAMES,
} from "./QuizThumbnail.constants";
import type { QuizThumbnailProps } from "./QuizThumbnail.types";

// The picture of a quiz: its own background with one of its orientations in
// the middle, in full colour; when the row it belongs to moves on, the next
// one slides in from the right. A quiz without orientations shows the first
// letter of its name. Decoration: the name beside it says it all.
export const QuizThumbnail = ({
  slug,
  name,
  colors,
  orientations,
  shift = RESTING_SHIFT,
  size = "row",
  style,
}: QuizThumbnailProps) => {
  const cells = getOrientationWindow(
    orientations,
    shift.offset,
    QUIZ_THUMBNAIL_LENGTH,
  );

  return (
    <span
      aria-hidden="true"
      className={`relative shrink-0 overflow-hidden bg-mp-dark-teal ${BOX_CLASS_NAMES[size]}`}
      style={style}
    >
      <QuizBackground slug={slug} colors={colors} mode="dark" />
      {cells.length > 0 ? (
        <span
          data-testid="quiz-thumbnail-track"
          className={`absolute inset-y-0 left-0 flex ${shift.isShifting ? SLIDING_CLASS_NAMES[size] : ""}`}
        >
          {cells.map(({ item, key }) => (
            <span
              key={key}
              className={`flex items-center justify-center ${CELL_CLASS_NAMES[size]}`}
            >
              <OrientationAvatar
                imageUrl={item.imageUrl}
                avatar={item.avatar}
                color={item.color}
                size={AVATAR_SIZES[size]}
                isLazy
              />
            </span>
          ))}
        </span>
      ) : (
        <span
          className={`relative flex size-full items-center justify-center font-(family-name:--font-family-poppins) leading-none font-bold text-white ${LETTER_CLASS_NAMES[size]}`}
        >
          {Array.from(name)[0]}
        </span>
      )}
    </span>
  );
};
