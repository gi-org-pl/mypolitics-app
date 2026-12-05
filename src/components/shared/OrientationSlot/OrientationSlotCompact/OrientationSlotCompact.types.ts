import type { SlotOrientation } from "../OrientationSlot.types";

export interface OrientationSlotCompactProps {
  orientation?: SlotOrientation; // the one orientation of the end, if any
  onAdd: () => void; // opens the picker, where it is changed or removed
  isDropTarget: boolean;
  targetName?: string;
}
