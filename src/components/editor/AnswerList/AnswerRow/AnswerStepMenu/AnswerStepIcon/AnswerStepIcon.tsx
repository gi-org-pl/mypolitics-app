import {
  ANSWER_STEP_ICONS,
  CUSTOM_ANSWER_ICON,
} from "@/constants/answer-step-icons";
import { ANSWER_STEPS } from "@/constants/quiz-draft";
import type { AnswerStepIconProps } from "./AnswerStepIcon.types";

// The 24 px round mark of an answer's step, as the questionnaire draws it:
// a tick or a cross, strong or light, and the wave of a custom answer. Its
// control names it, so the mark is decoration.
export const AnswerStepIcon = ({ step }: AnswerStepIconProps) => (
  <img
    src={
      step === null
        ? CUSTOM_ANSWER_ICON
        : ANSWER_STEP_ICONS[ANSWER_STEPS[step].icon]
    }
    alt=""
    aria-hidden="true"
    className="size-6 shrink-0"
  />
);
