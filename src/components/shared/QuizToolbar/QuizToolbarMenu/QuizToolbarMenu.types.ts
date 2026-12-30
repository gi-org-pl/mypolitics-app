import type { QuizToolbarOption } from "../QuizToolbar.types";

export interface QuizToolbarMenuProps<Value extends string = string> {
  label: string; // the name of the filter, passed translated
  options: QuizToolbarOption<Value>[];
  onToggle: (value: Value) => void;
}
