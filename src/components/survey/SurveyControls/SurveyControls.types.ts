import type { Survey } from "@/types/survey";

export interface SurveyControlsProps {
  survey?: Survey; // the quiz, for its options; there are none without it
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

export interface SurveyControlsResetModalProps {
  quizName: string;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export type NumberRollDirection = "up" | "down";

export interface NumberRoll {
  value: number;
  previousValue?: number;
  direction: NumberRollDirection;
}

export interface ResetDialog {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  confirm: () => void;
}
