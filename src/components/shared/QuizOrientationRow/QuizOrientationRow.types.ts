import type {
  OrientationRowShift,
  OrientationRowSize,
} from "@/types/orientation-row";
import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";

export interface QuizOrientationRowProps {
  orientations: readonly QuizCatalogueOrientation[];
  shift: OrientationRowShift;
  base: string; // the colour of the picture behind the row: the veil and the side fades take it
  size?: OrientationRowSize;
}
