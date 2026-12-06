import type { OrientationGroup } from "@/types/orientation";
import type { NewAxisInput } from "@/types/quiz-draft";

export interface GhostAxisProps {
  orientationGroups: readonly OrientationGroup[]; // the quiz's orientations, for the pickers of its ends
  onCreate: (input: NewAxisInput) => void; // what the author started the new axis with
}
