import { SHAPE_CLASS_NAMES } from "./QuizGridSkeleton.constants";
import type { QuizGridSkeletonProps } from "./QuizGridSkeleton.types";

// The place of a grid of quiz cards while the quizzes are read: quiet grey
// shapes in the columns of `QuizGrid`.
export const QuizGridSkeleton = ({
  count,
  phoneLayout = "row",
}: QuizGridSkeletonProps) => (
  <div
    aria-hidden="true"
    className="grid w-full grid-cols-1 gap-2 md:grid-cols-2 md:gap-4 lg:grid-cols-3"
  >
    {Array.from({ length: count }, (_, index) => (
      <span
        key={index}
        className={`block animate-pulse bg-gi-ash motion-reduce:animate-none ${SHAPE_CLASS_NAMES[phoneLayout]}`}
      />
    ))}
  </div>
);
