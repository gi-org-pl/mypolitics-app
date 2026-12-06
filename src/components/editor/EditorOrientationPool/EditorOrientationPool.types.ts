import type { OrientationGroup } from "@/types/orientation";

export interface EditorOrientationPoolProps {
  groups: readonly OrientationGroup[];
  isPhone: boolean; // a section of the tab, whose pills are not dragged
}
