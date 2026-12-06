import { QUIZ_CARD_ROW_LENGTH } from "../QuizCard.constants";
import { getOrientationWindow } from "../utils/getOrientationWindow";
import { QuizCardDimmedAvatar } from "./QuizCardDimmedAvatar/QuizCardDimmedAvatar";
import { SHIFTING_CLASS_NAME } from "./QuizCardOrientationRow.constants";
import type { QuizCardOrientationRowProps } from "./QuizCardOrientationRow.types";

// The quiz's orientations along the bottom edge of the tile, half of each
// below the edge, dimmed toward the tile's colour and fading out at both
// sides. Pointing at the tile, focusing or touching it lifts the row by
// 10 px in full colour; while the row moves one place it is in full colour
// too. Only `transform` moves, so nothing around it shifts. Decoration: the
// quiz's name says what the tile is.
export const QuizCardOrientationRow = ({
  orientations,
  shift,
}: QuizCardOrientationRowProps) => {
  const items = getOrientationWindow(
    orientations,
    shift.offset,
    QUIZ_CARD_ROW_LENGTH,
  );

  return (
    <div
      aria-hidden="true"
      data-testid="quiz-card-orientation-row"
      data-lit={shift.isLit}
      className="group/row relative h-[calc(var(--row-size)/2+10px)] w-full shrink-0 overflow-hidden [--row-gap:8px] [--row-size:36px] [--row-step:calc(var(--row-size)+var(--row-gap))] md:[--row-gap:10px] md:[--row-size:44px]"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2">
        <div className="translate-y-2.5 transition-transform duration-200 group-hover:translate-y-0 group-focus-visible:translate-y-0 group-active:translate-y-0">
          <div
            data-testid="quiz-card-orientation-track"
            className={`flex gap-(--row-gap) ${shift.isShifting ? SHIFTING_CLASS_NAME : ""}`}
          >
            {items.map(({ item, key }) => (
              <QuizCardDimmedAvatar key={key} orientation={item} />
            ))}
          </div>
        </div>
      </div>
      <span className="absolute inset-y-0 left-0 w-12 bg-linear-to-r from-(--quiz-card-base) to-transparent md:w-18" />
      <span className="absolute inset-y-0 right-0 w-12 bg-linear-to-l from-(--quiz-card-base) to-transparent md:w-18" />
    </div>
  );
};
