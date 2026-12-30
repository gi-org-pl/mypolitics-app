import type { ReactNode } from "react";

import type { QuizCardEntry } from "@/types/quiz-catalogue";

export interface EduQuizzesProps {
  heading: ReactNode;
  quizzes: QuizCardEntry[];
  placeholderCount: number; // how many skeletons hold their places: about as many as the group has
  isLoading?: boolean; // the quizzes are on their way
}
