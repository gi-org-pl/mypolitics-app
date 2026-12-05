import type { RefObject } from "react";

export interface AnswerStepOptionsProps {
  menuId: string;
  menuRef: RefObject<HTMLDivElement | null>;
  choices: readonly (string | null)[]; // steps of ANSWER_STEPS, null for the custom answer
  step: string | null; // the current choice
  onPick: (step: string | null) => void;
}
