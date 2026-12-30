import type { QuizToolbarFiltersProps } from "../QuizToolbarFilters.types";

export interface QuizFilterSetProps extends QuizToolbarFiltersProps {
  onDone: () => void;
}
