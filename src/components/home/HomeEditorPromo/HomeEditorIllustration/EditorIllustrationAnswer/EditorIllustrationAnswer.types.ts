import type { Ref } from "react";

import type { SlotOrientation } from "@/components/shared/OrientationSlot/OrientationSlot.types";

export interface EditorIllustrationAnswerProps {
  label: string; // the answer, above its slot
  orientations: readonly SlotOrientation[]; // placed on the answer
  isDropTarget: boolean; // a pill is held over the answer
  slotRef?: Ref<HTMLDivElement>; // the place of the slot, where a way ends
}
