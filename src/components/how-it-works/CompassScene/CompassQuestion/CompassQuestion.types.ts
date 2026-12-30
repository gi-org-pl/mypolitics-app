import type { HolidayAnswers } from "@/types/how-it-works";
import type { SurveyAnswerKind, SurveyQuestion } from "@/types/survey";

export interface CompassQuestionProps {
  question: SurveyQuestion;
  answers: HolidayAnswers;
  onChange: (step: SurveyAnswerKind) => void;
}
