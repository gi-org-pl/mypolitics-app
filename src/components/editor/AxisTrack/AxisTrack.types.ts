import type { SlotOrientation } from "@/components/shared/OrientationSlot/OrientationSlot.types";
import type { OrientationGroup } from "@/types/orientation";
import type { AxisSide } from "@/types/quiz-draft";

// What a track needs of its axis: which axis it is (the drop targets of its
// ends are named after it), its kind and the orientations at its ends.
export interface AxisTrackAxis {
  id: string;
  kind: string;
  sides: Record<AxisSide, readonly SlotOrientation[]>;
}

export interface AxisTrackProps {
  axis: AxisTrackAxis;
  name: string; // the axis's title, or what stands for a missing one
  groups: readonly OrientationGroup[];
  isPhone: boolean;
  isOutline?: boolean; // the outline axis at the end of Podstawy: a dashed track
  onSideChange: (side: AxisSide, orientationIds: string[]) => void;
}
