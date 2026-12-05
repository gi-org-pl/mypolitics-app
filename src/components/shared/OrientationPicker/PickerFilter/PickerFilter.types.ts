import type { OrientationGroup } from "@/types/orientation";

export interface PickerFilterProps {
  groups: readonly OrientationGroup[];
  groupId?: string; // none: every kind
  onChange: (groupId: string | undefined) => void;
}
