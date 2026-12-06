import type { SlotOrientation } from "@/components/shared/OrientationSlot/OrientationSlot.types";
import type { CategoryOption } from "@/types/editor";
import type { OrientationGroup } from "@/types/orientation";
import type { AxisSide } from "@/types/quiz-draft";

import type { AxisCategoryValue } from "../AxisCategory/AxisCategory.types";
import type { SortableItemControls } from "../EditorSortableList/EditorSortableList.types";

// One axis the way its row shows it, in the language the editor edits.
export interface AxisRowAxis {
  id: string;
  name: string; // "" while the axis has no title yet
  kind: string; // a kind of the axis kind table: "regular", "compass_x", ...
  category: AxisCategoryValue;
  sides: Record<AxisSide, readonly SlotOrientation[]>; // in order; on a regular axis one at most
}

export interface AxisRowProps {
  axis: AxisRowAxis;
  categories: readonly CategoryOption[];
  orientationGroups: readonly OrientationGroup[]; // the quiz's orientations, for the picker
  usedBy?: readonly string[]; // the names of the result modules that show the axis
  controls?: SortableItemControls; // from the sortable list of Podstawy; none where the row is alone (the axis drawer)
  onRename: (name: string) => void;
  onCategoryChange: (value: AxisCategoryValue) => void;
  onKindChange: (
    kind: string,
    keep?: Partial<Record<AxisSide, string>>,
  ) => void; // keep: what an end that holds too many keeps
  onSideChange: (side: AxisSide, orientationIds: string[]) => void; // the end's whole new list
  onDelete: () => void; // after the confirmation
}
