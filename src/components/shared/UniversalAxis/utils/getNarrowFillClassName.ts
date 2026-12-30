import { isLightColor } from "@/utils/color/isLightColor";

import type { AxisSide } from "../UniversalAxis.types";

const OUTSIDE_CLASS_NAMES: Record<AxisSide, string> = {
  start: "@max-[2.5rem]:absolute @max-[2.5rem]:left-full @max-[2.5rem]:px-1",
  end: "@max-[2.5rem]:absolute @max-[2.5rem]:right-full @max-[2.5rem]:px-1",
};

// What the number of a fill does where the bar is so short that the fill is
// narrower than the number: a short bar on a phone cuts "17%". It goes out
// beside the fill, coloured as `getTextClassName` colours a number there, or,
// with nowhere to go - the other side, or a comparison - it is not drawn.
export const getNarrowFillClassName = (
  side: AxisSide,
  hasRoomOutside: boolean,
  color?: string,
): string => {
  if (!hasRoomOutside) return "@max-[2.5rem]:hidden";

  if (isLightColor(color)) {
    return `${OUTSIDE_CLASS_NAMES[side]} @max-[2.5rem]:text-gi-primary`;
  }

  return `${OUTSIDE_CLASS_NAMES[side]} ${color ? "@max-[2.5rem]:text-(--axis-color)" : "@max-[2.5rem]:text-gi-dark-gray"}`;
};
