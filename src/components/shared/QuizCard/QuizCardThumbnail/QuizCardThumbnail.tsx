import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { getOrientationWindow } from "@/utils/orientation-row/getOrientationWindow";
import { QUIZ_CARD_THUMBNAIL_LENGTH } from "../QuizCard.constants";
import { SLIDING_CLASS_NAME } from "./QuizCardThumbnail.constants";
import type { QuizCardThumbnailProps } from "./QuizCardThumbnail.types";

// The picture of a phone row: the quiz's own background with one of its
// orientations in the middle, in full colour; when the row moves on, the
// next one slides in from the right. A quiz without orientations shows the
// first letter of its name. Decoration: the name beside it says it all.
export const QuizCardThumbnail = ({
  slug,
  name,
  colors,
  orientations,
  shift,
}: QuizCardThumbnailProps) => {
  const cells = getOrientationWindow(
    orientations,
    shift.offset,
    QUIZ_CARD_THUMBNAIL_LENGTH,
  );

  return (
    <span
      aria-hidden="true"
      className="relative size-16 shrink-0 overflow-hidden rounded-[14px] bg-mp-dark-teal"
    >
      <QuizBackground slug={slug} colors={colors} mode="dark" />
      {cells.length > 0 ? (
        <span
          data-testid="quiz-card-thumbnail-track"
          className={`absolute inset-y-0 left-0 flex ${shift.isShifting ? SLIDING_CLASS_NAME : ""}`}
        >
          {cells.map(({ item, key }) => (
            <span
              key={key}
              className="flex size-16 items-center justify-center"
            >
              <OrientationAvatar
                imageUrl={item.imageUrl}
                color={item.color}
                size="thumbnail"
              />
            </span>
          ))}
        </span>
      ) : (
        <span className="relative flex size-full items-center justify-center font-(family-name:--font-family-poppins) text-2xl leading-none font-bold text-white">
          {name.charAt(0)}
        </span>
      )}
    </span>
  );
};
