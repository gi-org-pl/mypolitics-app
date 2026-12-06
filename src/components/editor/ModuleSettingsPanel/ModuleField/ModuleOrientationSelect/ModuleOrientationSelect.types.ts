import type { OrientationGroup } from "@/types/orientation";

export interface ModuleOrientationSelectProps {
  groups: readonly OrientationGroup[]; // every orientation of the quiz, by kind
  id?: string; // the one the module shows
  onChange: (id: string) => void;
}
