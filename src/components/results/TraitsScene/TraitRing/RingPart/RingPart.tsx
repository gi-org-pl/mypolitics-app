import type { CSSProperties } from "react";

import { getSafeColor } from "@/utils/color/getSafeColor";

import { MAX_GAP_SHARE, PART_GAP } from "./RingPart.constants";

interface RingPartProps {
  place: number;
  count: number; // how many parts the ring has
  share: number; // how much of it is filled, 0-1
  color?: string;
}

const ARC_CLASS_NAME =
  "fill-none [stroke-width:8] transition-[stroke-dasharray,stroke] duration-[var(--motion-value-duration,300ms)] ease-in-out motion-reduce:transition-none";

// One part of the ring: its track, and on it as much of the arc as the
// question gave of its points.
export const RingPart = ({ place, count, share, color }: RingPartProps) => {
  const safeColor = getSafeColor(color);
  const room = 360 / count;
  const gap = Math.min(PART_GAP, room * MAX_GAP_SHARE);
  const length = room - gap;
  const arc = { cx: 50, cy: 50, r: 45, pathLength: 360 };

  return (
    <g
      data-testid="ring-part"
      transform={`rotate(${room * place + gap / 2 - 90} 50 50)`}
    >
      <circle
        {...arc}
        strokeDasharray={`${length} 360`}
        className={`${ARC_CLASS_NAME} stroke-gi-primary/15`}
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
