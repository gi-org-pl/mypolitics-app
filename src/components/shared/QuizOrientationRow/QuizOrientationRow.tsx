import type { CSSProperties } from "react";

import {
  ORIENTATION_ROW_CLASS_NAME,
  ORIENTATION_ROW_LIFT_CLASS_NAME,
  ORIENTATION_ROW_SIZE_CLASS_NAMES,
} from "@/constants/orientation-row";
import { getOrientationWindow } from "@/utils/orientation-row/getOrientationWindow";

import {
  AVATAR_SIZES,
  FADE_CLASS_NAMES,
  ROW_LENGTHS,
  SHIFTING_CLASS_NAME,
} from "./QuizOrientationRow.constants";
import type { QuizOrientationRowProps } from "./QuizOrientationRow.types";
import { QuizOrientationRowAvatar } from "./QuizOrientationRowAvatar/QuizOrientationRowAvatar";

// A quiz's orientations along the bottom edge of a card or a band, half of
// each below the edge, dimmed toward the picture's colour and fading out at
// both sides. Pointing at the parent marked `group` with a mouse or focusing
// it lifts the row by 10 px in full colour, a finger does not; the row slides
// one place on its own without changing colour. Only `transform` moves, so
// nothing around it shifts.
// Decoration: the parent's text says what it is.
export const QuizOrientationRow = ({
  orientations,
  shift,
  base,
  size = "card",
}: QuizOrientationRowProps) => {
  const items = getOrientationWindow(
    orientations,
    shift.offset,
    ROW_LENGTHS[size],
  );
  const fadeClassName = `absolute inset-y-0 ${FADE_CLASS_NAMES[size]} from-(--orientation-row-base) to-transparent`;

  return (
    <div
      aria-hidden="true"
      data-testid="quiz-orientation-row"
      className={`group/row ${ORIENTATION_ROW_CLASS_NAME} ${ORIENTATION_ROW_SIZE_CLASS_NAMES[size]}`}
      style={{ "--orientation-row-base": base } as CSSProperties}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2">
        <div
          className={`translate-y-2.5 transition-transform duration-200 motion-reduce:transition-none ${ORIENTATION_ROW_LIFT_CLASS_NAME}`}
        >
          <div
            data-testid="quiz-orientation-track"
            className={`flex gap-(--row-gap) ${shift.isShifting ? SHIFTING_CLASS_NAME : ""}`}
          >
            {items.map(({ item, key }) => (
              <QuizOrientationRowAvatar
                key={key}
                orientation={item}
                size={AVATAR_SIZES[size]}
              />
            ))}
          </div>
        </div>
      </div>
      <span className={`${fadeClassName} left-0 bg-linear-to-r`} />
      <span className={`${fadeClassName} right-0 bg-linear-to-l`} />
    </div>
  );
};
