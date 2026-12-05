import type { PickerOrientation } from "../OrientationPicker.types";

export interface PickerRowProps {
  orientation: PickerOrientation;
  type: "checkbox" | "radio";
  isChecked: boolean;
  onChange: () => void;
}
