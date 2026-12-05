import type { SurveyAnswerShortcutProps } from "./SurveyAnswerShortcut.types";

// The number of an answer in a small square block, as a key cap, at the end
// of the answer while Ctrl or Meta is held. It is decoration: the answer
// tells assistive technology its shortcut itself (`aria-keyshortcuts`).
export const SurveyAnswerShortcut = ({ digit }: SurveyAnswerShortcutProps) => (
  <span
    aria-hidden="true"
    data-testid="survey-answer-shortcut"
    className="relative z-10 flex size-6 shrink-0 items-center justify-center rounded-md border border-gi-dark-ash bg-white text-xs leading-none font-bold text-gi-primary"
  >
    {digit}
  </span>
);
