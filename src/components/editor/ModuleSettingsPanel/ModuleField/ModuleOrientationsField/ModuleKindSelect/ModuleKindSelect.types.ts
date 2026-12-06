import type { OrientationGroup } from "@/types/orientation";

export interface ModuleKindSelectProps {
  labelledBy: string; // the id of the field's label
  groups: readonly OrientationGroup[]; // the kinds the quiz has orientations of
  kind?: string; // the kind whose every orientation the module shows, and only those
  hasPick: boolean; // the module shows orientations picked one by one
  onChange: (kind: string) => void;
}
