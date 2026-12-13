import type { CSSProperties } from "react";

import { getSafeColor } from "@/utils/color/getSafeColor";

import type { QuizOptionClockProps } from "./QuizOptionClock.types";
import { toClockSectorPath } from "./utils/toClockSectorPath";

// A clock face on a disc of a colour, the size of its parent: a faint white
// dial with the marks of the quarters and the share of an hour a quiz takes
// filled in white from twelve o'clock, as an icon of the set sits on its
// disc.
export const QuizOptionClock = ({ minutes, color }: QuizOptionClockProps) => {
  const safeColor = getSafeColor(color);

  return (
    <svg
      viewBox="0 0 32 32"
      className={`size-full ${safeColor ? "text-(--clock-color)" : "text-gi-dark-gray"}`}
      style={
        safeColor
          ? ({ "--clock-color": safeColor } as CSSProperties)
          : undefined
      }
    >
      <circle cx="16" cy="16" r="16" fill="currentColor" />
      <circle
        cx="16"
        cy="16"
        r="9"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.45"
        strokeWidth="2"
      />
      <path
        d="M16 4.5v2M27.5 16h-2M16 27.5v-2M4.5 16h2"
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d={toClockSectorPath(minutes, 16, 16, 9)} fill="#fff" />
    </svg>
  );
};
