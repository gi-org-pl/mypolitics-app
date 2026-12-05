import type { ListedOrientation } from "@/types/orientation";

export interface PickerRowProps {
  orientation: ListedOrientation;
  type: "checkbox" | "radio";
  isChecked: boolean;
  onChange: () => void;
}
