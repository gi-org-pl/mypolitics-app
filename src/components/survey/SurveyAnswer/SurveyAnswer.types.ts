export type SurveyAnswerType =
  | "strongly-agree"
  | "agree"
  | "disagree"
  | "strongly-disagree"
  | "custom"
  | "custom-selectable";

export interface SurveyAnswerProps {
  title: string;
  type: SurveyAnswerType;
  onClick?: () => void;
  isDisabled?: boolean;
  isSelected?: boolean;
  shortcut?: number; // the digit that chooses it. Absent = none
  isShortcutShown?: boolean; // show the digit at its end (Ctrl or Meta held)
}
