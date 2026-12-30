import { FILL_CLASS_NAME, TINT_CLASS_NAME } from "@/constants/motion";

import type { TopicSegmentProps } from "./TopicSegment.types";

// The room of one topic in a bar, filled as far as its points go.
export const TopicSegment = ({
  topic: { room, value },
  color,
  isPale,
}: TopicSegmentProps) => (
  <span
    data-testid="topic-segment"
    className={`flex min-w-0 shrink bg-white ${FILL_CLASS_NAME}`}
    style={{ width: `${room}%` }}
  >
    <span
      data-pale={isPale}
      className={`h-full data-[pale=true]:opacity-45 ${TINT_CLASS_NAME}`}
      style={{ width: `${value}%`, backgroundColor: color }}
    />
  </span>
);
