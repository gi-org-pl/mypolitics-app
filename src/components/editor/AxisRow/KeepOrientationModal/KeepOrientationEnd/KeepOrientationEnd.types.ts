import type { CrowdedEnd } from "../KeepOrientationModal.types";

export interface KeepOrientationEndProps {
  kind: string; // the axis's type, which names the end
  end: CrowdedEnd;
  keptId?: string;
  onKeep: (id: string) => void;
}
