import type { OrientationRowShift } from "@/types/orientation-row";
import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";

export interface QuizCardThumbnailProps {
  slug: string;
  name: string;
  colors: readonly string[];
  orientations: readonly QuizCatalogueOrientation[];
  shift: OrientationRowShift;
}
