import type { OrientationRowShift } from "@/types/orientation-row";
import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";

export interface QuizCardFeaturedPictureProps {
  slug: string;
  colors: readonly string[];
  orientations: readonly QuizCatalogueOrientation[];
  shift: OrientationRowShift;
  lead: number; // how many places one movement brings in from the left
}
