import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

import type { QuizCardHeadingLevel } from "../QuizCard.types";

export interface QuizCardRowProps {
  quiz: QuizCatalogueEntry;
  headingLevel?: QuizCardHeadingLevel;
}
