import arrowDownIcon from "@/assets/icons/arrow-down-white.svg";
import arrowLeftIcon from "@/assets/icons/arrow-left-white.svg";
import arrowRightIcon from "@/assets/icons/arrow-right-white.svg";
import arrowUpIcon from "@/assets/icons/arrow-up-white.svg";
import type { NolanAxisDirection, NolanPoleSide } from "@/types/results";

// The distance from the middle of one axis of the compass at which a lean is
// moderate and extreme.
export const AXIS_MODERATE_COORDINATE = 1 / 3;
export const AXIS_EXTREME_COORDINATE = 1;

// The caps of the rows point where their side lies on the map, as the design
// draws them: the start of the horizontal axis is on the left and the start
// of the vertical one at the bottom (`getMapPoint`). They stand in for the
// icons of the orientations, which say nothing about a direction.
export const SIDE_ARROW_ICONS: Record<
  NolanAxisDirection,
  Record<NolanPoleSide, string>
> = {
  horizontal: { start: arrowLeftIcon, end: arrowRightIcon },
  vertical: { start: arrowDownIcon, end: arrowUpIcon },
};
