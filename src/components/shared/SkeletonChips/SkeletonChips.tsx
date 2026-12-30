import { SkeletonShape } from "@/components/shared/SkeletonShape/SkeletonShape";

import type { SkeletonChipsProps } from "./SkeletonChips.types";

// The facts of a quiz that are still on their way, as tall and as round as
// `QuizFactChip`.
export const SkeletonChips = ({
  tone,
  widths,
  className,
}: SkeletonChipsProps) => (
  <span className={className}>
    {widths.map((width, index) => (
      <SkeletonShape
        key={index}
        tone={tone}
        className={`h-10 rounded-full ${width}`}
      />
    ))}
  </span>
);
