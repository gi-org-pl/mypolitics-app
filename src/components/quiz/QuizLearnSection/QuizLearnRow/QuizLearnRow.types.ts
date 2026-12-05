import type { QuizExample } from "@/types/quiz-example";
import type { Survey } from "@/types/survey";

import type { QuizLearnRowKind } from "../QuizLearnSection.types";

export interface QuizLearnRowProps {
  kind: QuizLearnRowKind;
  isReversed: boolean; // the illustration on the right on desktop
  survey: Survey;
  example: QuizExample;
}
