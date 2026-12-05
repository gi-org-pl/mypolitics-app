import type { OrientationCoverage } from "@/types/comparison";
import type { Orientation } from "@/types/orientation";

export interface OrientationListItemProps {
  orientation: Orientation;
  score?: number; // the agreement a comparison would give. Absent = not shown
  coverage?: OrientationCoverage; // shown when the orientation answers less than 80% of the quiz
  onPick: (orientationId: string) => void;
}
