import { useLingui } from "@lingui/react/macro";
import { useEffect } from "react";
import { AnswerStepIcon } from "@/components/editor/AnswerStepIcon/AnswerStepIcon";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { POP_IN_CLASS_NAME, TINT_CLASS_NAME } from "@/constants/motion";
import { ANSWER_STEPS } from "@/constants/quiz-draft";
import type { AnswerStepOptionsProps } from "./AnswerStepOptions.types";

// The choices of an answer's step in a row under the answer, each a 36 px
// round target with its mark, the current one ringed. The left and right
// arrows move between them; the current one takes the focus when the row
// opens. It pops in from its top left corner.
export const AnswerStepOptions = ({
  menuId,
  menuRef,
  choices,
  step,
  onPick,
}: AnswerStepOptionsProps) => {
  const { t, i18n } = useLingui();

  useEffect(() => {
    menuRef.current
      ?.querySelector<HTMLButtonElement>('[aria-checked="true"]')
      ?.focus();
  }, [menuRef]);

  return (
    <div
      ref={menuRef}
      id={menuId}
      role="menu"
      aria-orientation="horizontal"
      aria-label={t`Stopień odpowiedzi`}
      className={`absolute top-full left-0 z-20 mt-1.5 flex origin-top-left gap-1 rounded-2xl border border-gi-light-gray-dark bg-white px-2.5 py-1.5 shadow-lg ${POP_IN_CLASS_NAME}`}
    >
      {choices.map((choice) => (
        <button
          key={choice ?? "custom"}
          type="button"
          role="menuitemradio"
          aria-checked={choice === step}
          aria-label={
            choice === null
              ? t`Własna odpowiedź`
              : i18n._(ANSWER_STEPS[choice].label)
          }
          onClick={() => onPick(choice)}
          className={`flex size-9 items-center justify-center rounded-full hover:bg-gi-ash ${choice === step ? "border-2 border-gi-primary" : ""} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
        >
          <AnswerStepIcon step={choice} />
        </button>
      ))}
    </div>
  );
};
