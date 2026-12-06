import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";

import type { QuizCardShift } from "../QuizCard.types";

export interface QuizCardOrientationRowProps {
  orientations: readonly QuizCatalogueOrientation[];
  shift: QuizCardShift;
}
