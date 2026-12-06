import type { OrientationGroup } from "@/types/orientation";
import type { AxisSide } from "@/types/quiz-draft";

import type { AxisRowAxis } from "../AxisRow.types";

export interface AxisTrackProps {
  axis: AxisRowAxis;
  name: string; // the axis's title, or what stands for a missing one
  groups: readonly OrientationGroup[];
  isPhone: boolean;
  onSideChange: (side: AxisSide, orientationIds: string[]) => void;
}
