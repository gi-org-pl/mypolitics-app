import type { HolidayAnswers, HolidayQuiz } from "@/types/how-it-works";
import type { SurveyAnswerKind, SurveyPossibleAnswer } from "@/types/survey";

export interface HolidayQuestionnaireProps {
  quiz: HolidayQuiz;
  answers: HolidayAnswers;
  onPress: (answer: SurveyPossibleAnswer, button: Element) => void; // the moment an answer is pressed
  onAnswer: (questionId: string, step: SurveyAnswerKind | null) => void; // its acknowledgement has played
  onRestart: () => void;
}
