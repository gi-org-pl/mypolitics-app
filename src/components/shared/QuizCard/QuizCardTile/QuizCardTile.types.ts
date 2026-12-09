import type { QuizCardEntry } from "@/types/quiz-catalogue";

import type { QuizCardHeadingLevel } from "../QuizCard.types";

export interface QuizCardTileProps {
  quiz: QuizCardEntry;
  headingLevel?: QuizCardHeadingLevel;
}
