import type { SlotOrientation } from "@/components/shared/OrientationSlot/OrientationSlot.types";
import type { OrientationGroup } from "@/types/orientation";
import type { AxisSide } from "@/types/quiz-draft";

export interface AxisEndProps {
  axisId: string;
  side: AxisSide;
  label: string; // "Lewa strona", "Góra"
  targetName: string; // "Transport · Góra", for the picker and the drop layer
  isSingle: boolean; // a regular axis: one orientation, no stack
  orientations: readonly SlotOrientation[];
  otherIds: readonly string[]; // the orientations at the other end, refused here
  groups: readonly OrientationGroup[];
  isPhone: boolean;
  onChange: (orientationIds: string[]) => void; // the end's whole new list
}
