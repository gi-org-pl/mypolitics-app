import { QuizCardSkeleton } from "@/components/shared/QuizCardSkeleton/QuizCardSkeleton";
import {
  QUIZ_GRID_CLASS_NAME,
  QUIZ_GRID_LAYOUT_CLASS_NAMES,
} from "@/constants/quiz-card";

import type { QuizGridSkeletonProps } from "./QuizGridSkeleton.types";

// The place of a grid of quiz cards (`QuizGrid`) while the quizzes are read:
// the skeletons of its cards in its columns, rows on a phone and tiles from
// the tablet up, with one more in the slot that closes the list. The width of
// the window is not known in the prerender, so both are drawn and CSS shows
// the one that fits.
export const QuizGridSkeleton = ({
  count,
  phoneLayout = "row",
  titleLines,
  chipCount,
  children,
}: QuizGridSkeletonProps) => (
  <div aria-hidden="true" className={QUIZ_GRID_CLASS_NAME}>
    {Array.from({ length: count }, (_, index) => (
      <div key={index} className="min-w-0">
        {phoneLayout === "row" && (
          <div className={QUIZ_GRID_LAYOUT_CLASS_NAMES.row}>
            <QuizCardSkeleton
              layout="row"
              index={index}
              titleLines={titleLines}
              chipCount={chipCount}
            />
          </div>
        )}
        <div
          className={
            phoneLayout === "row"
              ? QUIZ_GRID_LAYOUT_CLASS_NAMES.tile
              : "size-full"
          }
        >
          <QuizCardSkeleton
            layout="tile"
            index={index}
            titleLines={titleLines}
            chipCount={chipCount}
          />
        </div>
      </div>
    ))}
    {children && <div className="min-w-0">{children}</div>}
  </div>
);
