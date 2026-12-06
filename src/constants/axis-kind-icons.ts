import axisHorizontalIcon from "@/assets/icons/axis-horizontal.svg";
import axisRegularIcon from "@/assets/icons/axis-regular.svg";
import axisVerticalIcon from "@/assets/icons/axis-vertical.svg";

// The icons the axis kind table names, by name. A kind names its icon in its
// row (AXIS_KINDS); a new icon is one more entry here.
export const AXIS_KIND_ICONS: Record<string, string> = {
  axis: axisRegularIcon,
  "axis-horizontal": axisHorizontalIcon,
  "axis-vertical": axisVerticalIcon,
};
