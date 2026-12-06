export interface QuizFilterChipProps {
  label: string; // passed translated
  count?: number; // how many quizzes the option lists; left out where it says nothing (the orders)
  isChosen: boolean;
  onClick: () => void;
}
