import type { Orientation } from "@/types/orientation";

export type PickerOrientation = Pick<
  Orientation,
  "id" | "name" | "imageUrl" | "color"
>;

// Orientations of one kind, as the caller groups them: "Organizacje" and
// its orientations. Kinds with no orientation are left out by the caller.
export interface PickerGroup {
  id: string;
  label: string;
  orientations: readonly PickerOrientation[];
}

export interface OrientationPickerProps {
  heading: string; // "Dodaj do" or "Wybierz dla"
  targetName: string; // "Zgadzam się", "Kto decyduje? · prawy koniec"
  groups: readonly PickerGroup[];
  mode?: "multi" | "single"; // single: a regular axis end - a click picks and closes
  selectedIds?: readonly string[];
  variant?: "popover" | "sheet"; // sheet: the bottom sheet of a phone
  onDone: (ids: string[]) => void; // multi: "Gotowe"; single: the one picked
  onClose: () => void;
}
