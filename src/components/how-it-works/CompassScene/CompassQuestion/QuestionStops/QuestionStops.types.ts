import type { SurveyAnswerKind, SurveyPossibleAnswer } from "@/types/survey";

export interface QuestionStopsProps {
  possibleAnswers: SurveyPossibleAnswer[]; // in the order of the scale
  given?: SurveyPossibleAnswer; // none = the question was skipped
  onAnswer: (step: SurveyAnswerKind) => void;
}
