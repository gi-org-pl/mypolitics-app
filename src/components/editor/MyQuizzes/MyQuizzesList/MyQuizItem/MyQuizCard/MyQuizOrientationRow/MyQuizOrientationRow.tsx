import { ORIENTATION_ROW_LIFT_CLASS_NAME } from "@/constants/orientation-row";

import { MyQuizDimmedAvatar } from "./MyQuizDimmedAvatar/MyQuizDimmedAvatar";
import { MY_QUIZ_ROW_LENGTH } from "./MyQuizOrientationRow.constants";
import type { MyQuizOrientationRowProps } from "./MyQuizOrientationRow.types";
import { repeatOrientations } from "./utils/repeatOrientations";

// The quiz's orientations along the bottom edge of its card, as on the quiz
// cards of the home page: half of each below the edge, dimmed toward the
// card's colour and fading out at both sides. Pointing at the card with a
// mouse or focusing it lifts the row by 10 px in full colour, a finger does
// not. A quiz without orientations keeps the row's height, so the cards of a
// grid row line up.
// Decoration: the title says what the card is, and presses go through to
// the card.
export const MyQuizOrientationRow = ({
  orientations,
}: MyQuizOrientationRowProps) => (
  <div
    aria-hidden="true"
    data-testid="my-quiz-orientation-row"
    className="pointer-events-none relative h-8 w-full shrink-0 overflow-hidden rounded-b-3xl"
  >
    <div className="absolute top-0 left-1/2 -translate-x-1/2">
      <div
        className={`flex translate-y-2.5 gap-2.5 transition-transform duration-200 motion-reduce:transition-none ${ORIENTATION_ROW_LIFT_CLASS_NAME}`}
      >
        {repeatOrientations(orientations, MY_QUIZ_ROW_LENGTH).map(
          ({ key, orientation }) => (
            <MyQuizDimmedAvatar key={key} orientation={orientation} />
          ),
        )}
      </div>
    </div>
    <span className="absolute inset-y-0 left-0 w-18 bg-linear-to-r from-(--my-quiz-base) to-transparent" />
    <span className="absolute inset-y-0 right-0 w-18 bg-linear-to-l from-(--my-quiz-base) to-transparent" />
  </div>
);
