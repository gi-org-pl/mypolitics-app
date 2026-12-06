import type { OrientationGroup } from "@/types/orientation";

export interface ModuleOrientationsFieldProps {
  label: string; // "Orientacje", "Archetypy", "Cechy"
  groups: readonly OrientationGroup[]; // every orientation of the quiz, by kind
  ids: readonly string[]; // the ones the module shows, in its order
  isPhone: boolean; // the picker is a sheet from the bottom
  onChange: (ids: string[]) => void; // the module's whole new list
}
