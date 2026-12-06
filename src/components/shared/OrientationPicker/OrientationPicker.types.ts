import type { OrientationGroup } from "@/types/orientation";

export interface OrientationPickerProps {
  heading: string; // "Dodaj do" or "Wybierz dla"
  targetName: string; // "Zgadzam się", "Kto decyduje? · prawy koniec"
  groups: readonly OrientationGroup[];
  mode?: "multi" | "single"; // single: a regular axis end - a click picks and closes
  selectedIds?: readonly string[];
  variant?: "popover" | "sheet"; // sheet: the bottom sheet of a phone
  onDone: (ids: string[]) => void; // multi: "Gotowe"; single: the one picked
  onClose: () => void;
  onClear?: () => void; // single mode: "Usuń orientację" takes the picked one away
}
