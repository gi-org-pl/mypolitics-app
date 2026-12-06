import type { QuizExample } from "@/types/quiz-example";
import type { Survey } from "@/types/survey";

import type { QuizLearnRowKind } from "../../QuizLearnSection.types";

export interface QuizLearnRowIllustrationProps {
  kind: QuizLearnRowKind;
  survey: Survey;
  example: QuizExample;
}
