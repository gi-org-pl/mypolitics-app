import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { getOrientationWindow } from "@/utils/orientation-row/getOrientationWindow";
import { useQuizTransitionStyle } from "@/utils/page-transition/useQuizTransitionStyle";

import {
  FEATURED_ROW_LENGTH,
  ROW_CLASS_NAME,
  SHIFTING_CLASS_NAME,
} from "./QuizCardFeaturedPicture.constants";
import type { QuizCardFeaturedPictureProps } from "./QuizCardFeaturedPicture.types";

// The picture of a featured card: the quiz's own background with its
// orientations in full colour across the middle, sized by the picture's
// width so that the two outer ones are cut by its edges at exactly half -
// two whole ones between them from the tablet up, three on a phone. When the
// row moves, it slides right by `lead` places and the orientations waiting
// beyond the left edge come in. Beside the text it is at most 320 px wide, so
// on a card wider than the page's columns the orientations (then 96 px)
// still fit its height. Decoration: the card's text says what it is. On the
// way to the quiz's landing page it grows into the band of that page.
export const QuizCardFeaturedPicture = ({
  slug,
  colors,
  orientations,
  shift,
  lead,
}: QuizCardFeaturedPictureProps) => {
  const cells = getOrientationWindow(
    orientations,
    -shift.offset * lead,
    FEATURED_ROW_LENGTH,
  );
  const transitionStyle = useQuizTransitionStyle(slug, "card");

  return (
    <span
      aria-hidden="true"
      className="@container relative block h-30 w-full shrink-0 overflow-hidden bg-mp-dark-teal md:h-auto md:min-h-50 md:w-[42%] md:max-w-80"
      style={transitionStyle}
    >
      <QuizBackground slug={slug} colors={colors} mode="dark" />
      {cells.length > 0 && (
        <span className={ROW_CLASS_NAME}>
          <span
            data-testid="quiz-card-featured-track"
            className={`flex ${shift.isShifting ? SHIFTING_CLASS_NAME : ""}`}
          >
            {cells.map(({ item, key }) => (
              <span
                key={key}
                className="flex w-(--row-pitch) shrink-0 justify-center"
              >
                <span className="block size-[calc(var(--row-pitch)_-_var(--row-gap))]">
                  <OrientationAvatar
                    imageUrl={item.imageUrl}
                    color={item.color}
                    avatar={item.avatar}
                    size="fill"
                    isLazy
                  />
                </span>
              </span>
            ))}
          </span>
        </span>
      )}
    </span>
  );
};
