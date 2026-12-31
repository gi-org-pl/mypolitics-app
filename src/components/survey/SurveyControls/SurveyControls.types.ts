import type { Survey } from "@/types/survey";

export interface SurveyControlsProps {
  survey: Survey; // the quiz, for its options
  quizName: string;
  label?: string;
  categoryName?: string;
  questionsLeft?: number;
  isPreviousDisabled?: boolean;
  isResetDisabled?: boolean;
  previousLabel?: string; // accessible name of the back control, passed translated. Default: the label for the previous question
  onPrevious: () => void;
  onReset: () => void;
}

export interface SurveyControlsOptionsProps {
  survey: Survey;
  isResetDisabled: boolean;
  onReset: () => void;
}

export type SurveyControlsPillProps = Pick<
  SurveyControlsProps,
  "quizName" | "label" | "categoryName" | "questionsLeft"
>;

export interface SurveyControlsPillContent {
  text?: string;
  count?: number;
  isQuizName?: boolean; // the text is the name of the quiz: one line, whatever its length
}

export interface SurveyControlsCountProps {
  count: number;
}

export type NumberRollDirection = "up" | "down";

export interface NumberRoll {
  value: number;
  previousValue?: number;
  direction: NumberRollDirection;
}
