import type { CSSProperties } from "react";

import { getSafeColor } from "@/utils/color/getSafeColor";

import { PART_GAP } from "./RingPart.constants";

interface RingPartProps {
  place: number;
  count: number; // how many parts the ring has
  share: number; // how much of it is filled, 0-1
  isAsked: boolean; // it waits for the next answer
  color?: string;
}

const ARC_CLASS_NAME =
  "fill-none [stroke-width:8] transition-[stroke-dasharray,stroke] duration-[var(--motion-value-duration,300ms)] ease-in-out motion-reduce:transition-none";

// One part of the ring: its track, darker while its question is asked, and
// on it as much of the arc as the question gave of its points.
export const RingPart = ({
  place,
  count,
  share,
  isAsked,
  color,
}: RingPartProps) => {
  const safeColor = getSafeColor(color);
  const length = 360 / count - PART_GAP;
  const arc = { cx: 50, cy: 50, r: 45, pathLength: 360 };

  return (
    <g
      data-testid="ring-part"
      data-asked={isAsked}
      transform={`rotate(${(360 / count) * place + PART_GAP / 2 - 90} 50 50)`}
    >
      <circle
        {...arc}
        strokeDasharray={`${length} 360`}
        className={`${ARC_CLASS_NAME} ${isAsked ? "stroke-gi-primary/40" : "stroke-gi-primary/15"}`}
      />
      <circle
        {...arc}
        data-testid="ring-part-arc"
        strokeDasharray={`${length * share} 360`}
        className={`${ARC_CLASS_NAME} ${safeColor ? "stroke-(--trait-color)" : "stroke-gi-dark-gray"}`}
        style={
          safeColor
            ? ({ "--trait-color": safeColor } as CSSProperties)
            : undefined
        }
      />
    </g>
  );
};
