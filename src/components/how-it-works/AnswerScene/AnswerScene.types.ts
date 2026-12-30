import type { HolidayAnswers, HolidayQuiz } from "@/types/how-it-works";
import type { SurveyAnswerKind } from "@/types/survey";

export interface AnswerSceneProps {
  quiz: HolidayQuiz;
  answers: HolidayAnswers; // the reader's own
  onAnswer: (questionId: string, step: SurveyAnswerKind | null) => void;
  onRestart: () => void;
}
