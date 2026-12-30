import type { Ref } from "react";

export interface QuizToolbarFiltersButtonProps {
  ref?: Ref<HTMLButtonElement>;
  count: number; // how many options of the filters are chosen
  isOpen: boolean;
  controls: string; // the id of the filters it opens
  onClick: () => void;
}
