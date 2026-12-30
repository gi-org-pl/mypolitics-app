import type {
  SurveyAnswerKind,
  SurveyPossibleAnswer,
  SurveyQuestion,
} from "@/types/survey";

export interface HolidayQuestionProps {
  question: SurveyQuestion;
  step?: SurveyAnswerKind | null; // the answer it already has
  onPress: (answer: SurveyPossibleAnswer, button: Element) => void;
  onAnswer: (step: SurveyAnswerKind | null) => void; // null = skipped
}
