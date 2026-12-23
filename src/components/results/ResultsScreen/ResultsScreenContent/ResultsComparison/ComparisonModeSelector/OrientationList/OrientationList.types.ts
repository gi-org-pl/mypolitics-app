import type {
  OrientationChoice,
  OrientationCoverage,
} from "@/types/comparison";
import type { Orientation, OrientationType } from "@/types/orientation";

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
  groupLabels?: Partial<Record<OrientationType, string>>; // the quiz's own names of the groups, by type. A type absent = named by its type
  onPick: (orientationId: string) => void;
}
