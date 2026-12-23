import type { Ref } from "react";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import type { Orientation } from "@/types/orientation";

import { SMALLEST_PORTRAIT } from "../DoubleAxisScene.constants";
import type { PoleSide } from "../DoubleAxisScene.types";

interface PolePortraitProps {
  ref: Ref<HTMLDivElement>;
  side: PoleSide;
  orientation: Orientation;
  value: number; // the percent of the side
}

// The one who stands at an end of the axis, as large as the percent of that
// end. It grows from the corner over its own mark, and its room stays the
// same.
export const PolePortrait = ({
  ref,
  side,
  orientation: { imageUrl, color, avatar },
  value,
}: PolePortraitProps) => (
  <div
    ref={ref}
    data-testid={`pole-portrait-${side}`}
    className={`size-28 transition-[scale] duration-[var(--motion-value-duration,300ms)] ease-in-out motion-reduce:transition-none md:size-40 ${side === "start" ? "origin-bottom-left" : "origin-bottom-right"}`}
    style={{
      scale: SMALLEST_PORTRAIT + ((1 - SMALLEST_PORTRAIT) * value) / 100,
    }}
  >
    <OrientationAvatar
      imageUrl={imageUrl}
      color={color}
      avatar={avatar}
      size="fill"
    />
  </div>
);
