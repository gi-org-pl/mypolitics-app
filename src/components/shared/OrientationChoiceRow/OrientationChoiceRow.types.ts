import type { ListedOrientation } from "@/types/orientation";

export interface OrientationChoiceRowProps {
  orientation: ListedOrientation;
  type: "checkbox" | "radio";
  isChecked: boolean;
  onChange: () => void;
  groupName?: string; // the radio group the row belongs to, where a dialog has several
}
