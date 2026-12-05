import { Trans, useLingui } from "@lingui/react/macro";

import gripIcon from "@/assets/icons/grip.svg";
import { WeightMenu } from "@/components/editor/WeightMenu/WeightMenu";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { isBlank } from "@/utils/text/isBlank";
import type { AnswerRowProps } from "./AnswerRow.types";
import { AnswerStepMenu } from "./AnswerStepMenu/AnswerStepMenu";

// One answer of a question: the grip, then a box with the step mark, the
// text edited in place and the weight pill. The box is outlined in primary
// while the text is edited, and in red while the text is empty and not
// being edited. Enter ends the line: an answer is one paragraph that wraps.
// Where the text has less than 128 px beside the pill, the pill moves under
// it, to the right.
// An answer whose step repeats one above it says so under the box.
export const AnswerRow = ({
  answer,
  controls,
  isRepeatedStep,
  onTextChange,
  onStepChange,
  onWeightChange,
}: AnswerRowProps) => {
  const { t } = useLingui();
  const isEmpty = isBlank(answer.text);

  return (
    <li
      ref={controls.setNodeRef}
      style={controls.style}
      data-answer-id={answer.id}
      className={`flex flex-col gap-1 ${controls.isDragging ? "opacity-40" : ""}`}
    >
      <div className="flex items-start gap-1">
        <button
          type="button"
          {...controls.handleProps}
          className={`flex h-10 w-6 shrink-0 cursor-grab items-center justify-center rounded-lg text-gi-gray hover:text-gi-primary ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
        >
          <span
            aria-hidden
            className={`${ICON_MASK_CLASS_NAME} h-4 w-3 mask-contain`}
            style={getIconMaskStyle(gripIcon)}
          />
        </button>
        <div
          className={`relative flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border bg-white py-2 ps-3 pe-2 focus-within:border-gi-primary focus-within:ring-1 focus-within:ring-gi-primary focus-within:ring-inset ${isEmpty ? "border-gi-red" : "border-gi-ash"} ${TINT_CLASS_NAME}`}
        >
          <AnswerStepMenu step={answer.step} onChange={onStepChange} />
          <textarea
            rows={1}
            value={answer.text}
            aria-label={t`Treść odpowiedzi`}
            aria-invalid={isEmpty}
            placeholder={t`Wpisz treść odpowiedzi`}
            onChange={(event) => onTextChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") event.preventDefault();
            }}
            className="field-sizing-content min-w-32 flex-1 resize-none bg-transparent text-base leading-5 font-bold text-gi-primary outline-none placeholder:font-normal placeholder:text-gi-primary/50"
          />
          <span className="ms-auto">
            <WeightMenu value={answer.weight} onChange={onWeightChange} />
          </span>
        </div>
      </div>
      {isRepeatedStep && (
        <p className="ms-7 text-xs leading-4 text-gi-dark-gray">
          <Trans>Ten sam stopień skali co odpowiedź wyżej</Trans>
        </p>
      )}
    </li>
  );
};
