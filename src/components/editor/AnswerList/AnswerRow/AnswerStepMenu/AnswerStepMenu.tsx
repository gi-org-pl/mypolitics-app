import { useLingui } from "@lingui/react/macro";
import { AnswerStepIcon } from "@/components/editor/AnswerStepIcon/AnswerStepIcon";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { ANSWER_STEPS } from "@/constants/quiz-draft";
import { useMenuPopover } from "@/utils/menu/useMenuPopover";
import type { AnswerStepMenuProps } from "./AnswerStepMenu.types";
import { AnswerStepOptions } from "./AnswerStepOptions/AnswerStepOptions";
import { getStepChoices } from "./utils/getStepChoices";
import { toKnownStep } from "./utils/toKnownStep";

// The step mark at the start of an answer, and the row of five choices it
// opens under the answer: the four steps of the scale and the custom answer
// in their middle. Picking one closes the row. A step the table does not
// know is shown as a custom answer.
export const AnswerStepMenu = ({ step, onChange }: AnswerStepMenuProps) => {
  const { t, i18n } = useLingui();
  const menu = useMenuPopover();
  const known = toKnownStep(step);
  const name =
    known === null ? t`Własna odpowiedź` : i18n._(ANSWER_STEPS[known].label);

  return (
    <div className="inline-flex" onKeyDown={menu.onKeyDown}>
      <button
        ref={menu.buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={menu.isOpen}
        aria-controls={menu.isOpen ? menu.menuId : undefined}
        aria-label={t`Stopień odpowiedzi: ${name}`}
        onClick={menu.toggle}
        className={`-m-1 flex size-8 shrink-0 items-center justify-center rounded-full hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        <AnswerStepIcon step={known} />
      </button>
      {menu.isOpen && (
        <AnswerStepOptions
          menuId={menu.menuId}
          menuRef={menu.menuRef}
          choices={getStepChoices(Object.keys(ANSWER_STEPS))}
          step={known}
          onPick={(choice) => {
            onChange(choice);
            menu.close();
          }}
        />
      )}
    </div>
  );
};
