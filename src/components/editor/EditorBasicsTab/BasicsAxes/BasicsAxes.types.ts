import type { ListedOrientation, OrientationGroup } from "@/types/orientation";
import type { NewAxisInput } from "@/types/quiz-draft";

export interface BasicsAxesProps {
  groups: readonly OrientationGroup[]; // the quiz's orientations, for the pickers of the ends
  orientations: ReadonlyMap<string, ListedOrientation>; // the same, by id
  onCreateAxis: (input: NewAxisInput) => void; // the outline axis was given something
}
