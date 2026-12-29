import type { CSSProperties, Ref } from "react";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { MOVE_CLASS_NAME } from "@/constants/motion";
import type { Orientation } from "@/types/orientation";

interface AxisRiderProps {
  ref: Ref<HTMLDivElement>;
  orientation: Orientation;
  value: number; // the percent the fill of the bar ends at
}

// The one a bar is about, standing over the end of its fill and riding on it
// as it grows. It stays over the bar at both of its ends. The fill starts
// behind the round mark of the bar, 20 px from its left edge.
export const AxisRider = ({
  ref,
  orientation: { imageUrl, color, avatar },
  value,
}: AxisRiderProps) => (
  <div className="relative ml-5 h-28 [--rider-size:7rem] md:h-40 md:[--rider-size:10rem]">
    <div
      ref={ref}
      data-testid="axis-rider"
      className={`absolute bottom-0 left-[clamp(-1.25rem,calc(var(--axis-position)-var(--rider-size)/2),calc(100%-var(--rider-size)))] size-(--rider-size) ${MOVE_CLASS_NAME}`}
      style={{ "--axis-position": `${value}%` } as CSSProperties}
    >
      <OrientationAvatar
        imageUrl={imageUrl}
        color={color}
        avatar={avatar}
        size="fill"
      />
    </div>
  </div>
);
