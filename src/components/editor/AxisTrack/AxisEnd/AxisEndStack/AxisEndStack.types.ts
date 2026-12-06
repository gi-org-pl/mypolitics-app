import type { SlotOrientation } from "@/components/shared/OrientationSlot/OrientationSlot.types";
import type { AxisSide } from "@/types/quiz-draft";

export interface AxisEndStackProps {
  label: string; // "Lewa strona", "Dół"
  side: AxisSide; // which edge the stack keeps to
  orientations: readonly SlotOrientation[]; // the end's orientations after the first
  hasFirst: boolean; // the end has its first orientation: the plus shows
  isDropTarget: boolean;
  isPhone: boolean;
  targetName: string;
  onAdd: () => void;
  onRemove: (id: string) => void;
}
