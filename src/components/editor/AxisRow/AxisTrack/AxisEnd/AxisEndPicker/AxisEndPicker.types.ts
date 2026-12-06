import type { RefObject } from "react";

import type { OrientationGroup } from "@/types/orientation";
import type { AxisSide } from "@/types/quiz-draft";

export interface AxisEndPickerProps {
  pickerRef: RefObject<HTMLElement | null>; // presses inside it do not close it
  side: AxisSide; // which edge of the end the popover keeps to
  targetName: string;
  groups: readonly OrientationGroup[];
  excludedIds: readonly string[]; // at the other end of the axis
  selectedIds: readonly string[]; // at this end
  isSingle: boolean;
  isPhone: boolean;
  onDone: (ids: string[]) => void; // the end's whole new list
  onClose: () => void;
}
