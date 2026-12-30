import type { QuizTag } from "@/types/quiz-tags";

import type { QuizToolbarOption } from "../QuizToolbar.types";

export interface QuizToolbarTopicsProps {
  topics: QuizToolbarOption<QuizTag>[];
  onChange: (tags: QuizTag[]) => void;
}
