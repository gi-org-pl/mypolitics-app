import type { ReactNode } from "react";

import type { QuizCardHeadingLevel } from "@/components/shared/QuizCard/QuizCard.types";
import type { QuizCardEntry } from "@/types/quiz-catalogue";

export interface QuizGridProps {
  quizzes: QuizCardEntry[];
  headingLevel?: QuizCardHeadingLevel; // of every card's heading

  children?: ReactNode; // one more item after the quizzes, in a slot of its own
}
