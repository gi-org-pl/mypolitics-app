import type { QuizToolbarOption } from "@/types/quiz-filters";

export interface QuizToolbarMenuOptionProps
  extends Omit<QuizToolbarOption, "value"> {
  onClick: () => void;
}
