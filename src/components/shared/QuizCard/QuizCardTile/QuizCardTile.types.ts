import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

import type { QuizCardHeadingLevel } from "../QuizCard.types";

export interface QuizCardTileProps {
  quiz: QuizCatalogueEntry;
  headingLevel?: QuizCardHeadingLevel;
}
