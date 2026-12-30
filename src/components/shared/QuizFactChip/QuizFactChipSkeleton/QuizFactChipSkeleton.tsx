import { SkeletonShape } from "@/components/shared/SkeletonShape/SkeletonShape";

import {
  CHIP_CLASS_NAME,
  CHIP_ICON_SIZE_CLASS_NAME,
} from "../QuizFactChip.constants";
import type { QuizFactChipSkeletonProps } from "./QuizFactChipSkeleton.types";

// The place of a `QuizFactChip` whose text is about known. The browser sizes
// it by that text, unseen: browsers set the same text a fraction of a pixel
// apart, which is enough to move a chip to the next row, so no fixed width
// wraps where the real chips do in all of them.
export const QuizFactChipSkeleton = ({
  tone,
  label,
}: QuizFactChipSkeletonProps) => (
  <span className="relative">
    <span className={`${CHIP_CLASS_NAME} invisible`}>
      <span className={`shrink-0 ${CHIP_ICON_SIZE_CLASS_NAME}`} />
      {label}
    </span>
    <SkeletonShape tone={tone} className="absolute inset-0 rounded-full" />
  </span>
);
