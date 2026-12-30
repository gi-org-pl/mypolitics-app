import type { QuizToolbarOption } from "@/types/quiz-filters";

export interface QuizToolbarMenuProps<Value extends string = string> {
  label: string; // the name of the filter, passed translated
  options: QuizToolbarOption<Value>[];
  isAtStart?: boolean; // it stands at the left edge of the page at every width, not only on a tablet
  onToggle: (value: Value) => void;
}
