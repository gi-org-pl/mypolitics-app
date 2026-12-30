import type { QuizOptionIcon } from "@/types/quiz-filters";

export interface QuizToolbarTopicProps {
  label: string; // passed translated
  icon?: QuizOptionIcon; // absent: all topics
  isChosen: boolean;
  onClick: () => void;
}
