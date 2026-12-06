import type { CSSProperties } from "react";

import { SCALE_STOP_COUNT } from "@/constants/comparison";

// A span of the line between two stops, in percent of the line: a stop
// stands in the middle of its part.
export const toSpanStyle = ({
  from,
  to,
}: {
  from: number;
  to: number;
}): CSSProperties => {
  const part = 100 / SCALE_STOP_COUNT;

  return { left: `${(from + 0.5) * part}%`, width: `${(to - from) * part}%` };
};
