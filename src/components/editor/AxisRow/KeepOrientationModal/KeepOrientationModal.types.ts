import type { SlotOrientation } from "@/components/shared/OrientationSlot/OrientationSlot.types";
import type { AxisSide } from "@/types/quiz-draft";

export interface CrowdedEnd {
  side: AxisSide;
  orientations: readonly SlotOrientation[]; // more than the new type takes
}

export interface KeepOrientationModalProps {
  isOpen: boolean;
  kind: string; // the axis's type before the change, which names its ends
  ends: readonly CrowdedEnd[];
  onConfirm: (keep: Partial<Record<AxisSide, string>>) => void;
  onCancel: () => void;
}
