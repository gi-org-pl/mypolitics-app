export interface QuizFilterGroupOption<Value extends string = string> {
  value: Value;
  label: string; // passed translated
  count?: number;
  isChosen: boolean;
}

export interface QuizFilterGroupProps<Value extends string = string> {
  heading: string; // passed translated
  options: QuizFilterGroupOption<Value>[];
  onToggle: (value: Value) => void;
}
