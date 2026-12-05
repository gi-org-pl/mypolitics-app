import type { PickerGroup } from "../OrientationPicker.types";

export interface PickerFilterProps {
  groups: readonly PickerGroup[];
  groupId?: string; // none: every kind
  onChange: (groupId: string | undefined) => void;
}
