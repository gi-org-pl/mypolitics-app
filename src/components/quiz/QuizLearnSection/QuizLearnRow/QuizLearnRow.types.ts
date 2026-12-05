import type { QuizExample } from "@/types/quiz-example";
import type { Survey } from "@/types/survey";

import type { QuizLearnRowKind } from "../QuizLearnSection.types";

export interface QuizLearnRowProps {
  kind: QuizLearnRowKind;
  isReversed: boolean; // the illustration on the right from the tablet up
  survey: Survey;
  example: QuizExample;
}
