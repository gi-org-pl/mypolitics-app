import type { QuizFilterOption } from "@/constants/quiz-filters";

export interface QuizToolbarSortProps<Value extends string = string> {
  value: Value;
  options: readonly QuizFilterOption<Value>[]; // the orders of the list, in the order of the menu
  onChange: (value: Value) => void;
}
