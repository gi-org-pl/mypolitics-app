import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";

import type { QuizCardShift } from "../QuizCard.types";

export interface QuizCardThumbnailProps {
  slug: string;
  name: string;
  colors: readonly string[];
  orientations: readonly QuizCatalogueOrientation[];
  shift: QuizCardShift;
}
