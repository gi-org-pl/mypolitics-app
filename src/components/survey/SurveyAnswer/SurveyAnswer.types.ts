import type { ReactNode } from "react";

import type { SurveyAnswerKind } from "@/types/survey";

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
  step?: SurveyAnswerKind; // the step of the scale it is, whatever its type: it is filled in the colour of the step
  onClick?: () => void;
  isDisabled?: boolean;
  isSelected?: boolean;
  shortcut?: number; // the digit that chooses it. Absent = none
  isShortcutShown?: boolean; // show the digit at its end (Ctrl or Meta held)
  icon?: ReactNode; // a picture of the answer in place of the mark of its type, in a 32 px disc slot
  radio?: SurveyAnswerRadio; // given: the answer is a radio of a radio group, which moves the focus between its answers. Absent = a button
}

// An answer as a radio of a group: whether it is the chosen one, and whether
// Tab reaches it - one answer of a group at a time.
export interface SurveyAnswerRadio {
  isChecked: boolean;
  isFocusable: boolean;
}
