export interface ToggleChipProps {
  label: string; // passed translated
  count?: number; // how many quizzes the option lists; left out where it says nothing
  isChosen: boolean;
  isDisabled?: boolean; // the option cannot be chosen now (a limit is reached)
  onClick: () => void;
}
