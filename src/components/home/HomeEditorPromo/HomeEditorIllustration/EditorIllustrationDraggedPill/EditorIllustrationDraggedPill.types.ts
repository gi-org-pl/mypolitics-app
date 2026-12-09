import type { SlotOrientation } from "@/components/shared/OrientationSlot/OrientationSlot.types";

import type { PillTravel } from "../HomeEditorIllustration.types";

export interface EditorIllustrationDraggedPillProps {
  orientation: SlotOrientation;
  travel: PillTravel; // where it starts and how far it goes
  isTravelled: boolean; // false: over the pool; true: over the first answer
}
