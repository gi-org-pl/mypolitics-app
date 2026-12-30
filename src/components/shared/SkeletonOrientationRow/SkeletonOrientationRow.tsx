import {
  ORIENTATION_ROW_CLASS_NAME,
  ORIENTATION_ROW_SIZE_CLASS_NAMES,
} from "@/constants/orientation-row";

import {
  CIRCLES_CLASS_NAME,
  FADE_CLASS_NAMES,
} from "./SkeletonOrientationRow.constants";
import type { SkeletonOrientationRowProps } from "./SkeletonOrientationRow.types";

// The orientations along the bottom edge of a dark card or band while they
// are on their way: circles in the places of `QuizOrientationRow`, half of
// each below the edge, fading out at both sides whatever is behind them.
export const SkeletonOrientationRow = ({
  size,
}: SkeletonOrientationRowProps) => (
  <span
    aria-hidden="true"
    data-testid="skeleton-orientation-row"
    className={`block ${ORIENTATION_ROW_CLASS_NAME} ${ORIENTATION_ROW_SIZE_CLASS_NAMES[size]} ${FADE_CLASS_NAMES[size]}`}
  >
    <span className={CIRCLES_CLASS_NAME} />
  </span>
);
