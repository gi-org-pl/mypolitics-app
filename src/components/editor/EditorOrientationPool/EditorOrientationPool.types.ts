import type { OrientationGroup } from "@/types/orientation";

export interface EditorOrientationPoolProps {
  groups: readonly OrientationGroup[];
  isPhone: boolean; // a section of the tab, whose pills are not dragged
  isReadOnly?: boolean; // the quiz is only read: no new orientation, no drag, no form
}
