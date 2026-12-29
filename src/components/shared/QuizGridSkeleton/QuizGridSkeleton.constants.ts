import type { QuizGridSkeletonProps } from "./QuizGridSkeleton.types";

// About the height, and the corners, of a row and of a tile of `QuizCard`.
export const SHAPE_CLASS_NAMES: Record<
  NonNullable<QuizGridSkeletonProps["phoneLayout"]>,
  string
> = {
  row: "h-20 rounded-[20px] md:h-40 md:rounded-3xl",
  tile: "h-40 rounded-3xl",
};
