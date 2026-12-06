import type { SurveyQuestion } from "@/types/survey";

export interface AdminQuizQuestionProps {
  number: number; // from 1, in the order of the quiz
  question: SurveyQuestion;
}
