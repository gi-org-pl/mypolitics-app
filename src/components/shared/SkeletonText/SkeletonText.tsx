import { SkeletonShape } from "@/components/shared/SkeletonShape/SkeletonShape";

import type { SkeletonTextProps } from "./SkeletonText.types";

// Lines of text that are still on their way. It takes the type size and the
// line height of the element it stands in, the ones of the real text, so
// that as many lines of the text take the same height: each line is a line
// box (`1lh`) with a bar about as tall as the letters.
export const SkeletonText = ({ tone, lines }: SkeletonTextProps) => (
  <span className="flex w-full min-w-0 flex-col">
    {lines.map((width, index) => (
      <span key={index} className={`flex h-[1lh] items-center ${width}`}>
        <SkeletonShape tone={tone} className="h-[0.7em] w-full rounded-full" />
      </span>
    ))}
  </span>
);
