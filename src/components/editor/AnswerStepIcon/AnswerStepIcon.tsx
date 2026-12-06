import {
  ANSWER_STEP_ICONS,
  CUSTOM_ANSWER_ICON,
} from "@/constants/answer-step-icons";
import { ANSWER_STEPS } from "@/constants/quiz-draft";
import type { AnswerStepIconProps } from "./AnswerStepIcon.types";

// The round mark of an answer's step, as the questionnaire draws it: a tick
// or a cross, strong or light, and the wave of a custom answer - 24 px
// where it is picked, 20 px beside an answer's matching. What it stands
// beside names it, so the mark is decoration.
export const AnswerStepIcon = ({
  step,
  size = "regular",
}: AnswerStepIconProps) => (
  <img
    src={
      step === null
        ? CUSTOM_ANSWER_ICON
        : ANSWER_STEP_ICONS[ANSWER_STEPS[step].icon]
    }
    alt=""
    aria-hidden="true"
    className={`shrink-0 ${size === "small" ? "size-5" : "size-6"}`}
  />
);
