import type { QuizToolbarOption } from "@/types/quiz-filters";
import type { QuizTag } from "@/types/quiz-tags";

export interface QuizToolbarTopicsProps {
  topics: QuizToolbarOption<QuizTag>[];
  onChange: (tags: QuizTag[]) => void;
}
