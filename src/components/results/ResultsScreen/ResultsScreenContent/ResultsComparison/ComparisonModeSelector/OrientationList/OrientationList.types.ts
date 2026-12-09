import type {
  OrientationChoice,
  OrientationCoverage,
} from "@/types/comparison";
import type { Orientation } from "@/types/orientation";

// One orientation as the list shows it, with what a comparison would give
// when it is known.
export interface OrientationListEntry {
  orientation: Orientation;
  score?: number;
  coverage?: OrientationCoverage;
}

export interface OrientationListProps {
  orientations: Orientation[]; // the offered orientations, in the order they are listed
  choices?: OrientationChoice[]; // the same with what a comparison would give. Given = the agreement and the coverage are shown, the closest first in each group
  onPick: (orientationId: string) => void;
}
