import type { SurveyAnswerShortcutProps } from "./SurveyAnswerShortcut.types";

// The key of an answer or of a control in a small block, as a key cap, while
// Ctrl or Meta is held: square for a digit or an arrow, as wide as a word
// needs. It is decoration: the control tells assistive technology its
// shortcut itself (`aria-keyshortcuts`).
export const SurveyAnswerShortcut = ({ label }: SurveyAnswerShortcutProps) => (
  <span
    aria-hidden="true"
    data-testid="survey-answer-shortcut"
    className="relative z-10 flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md px-1 border border-gi-dark-ash bg-white text-xs leading-none font-bold text-gi-primary"
  >
    {label}
  </span>
);
