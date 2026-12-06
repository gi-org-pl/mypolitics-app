import type { RefObject } from "react";

import type { OrientationGroup } from "@/types/orientation";

export interface OrientationPickerOverlayProps {
  pickerRef: RefObject<HTMLElement | null>; // presses inside it do not close it
  align: "start" | "end"; // which edge of the place it belongs to the popover keeps to
  targetName: string;
  groups: readonly OrientationGroup[];
  excludedIds: readonly string[]; // not offered: those at the other end of an axis
  selectedIds: readonly string[]; // already there
  isSingle: boolean;
  isPhone: boolean;
  onDone: (ids: string[]) => void; // the place's whole new list
  onClose: () => void;
}
