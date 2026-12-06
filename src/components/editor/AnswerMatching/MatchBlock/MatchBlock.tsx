import { Trans, useLingui } from "@lingui/react/macro";
import { useCallback } from "react";

import { AnswerStepIcon } from "@/components/editor/AnswerStepIcon/AnswerStepIcon";
import { OrientationPickerOverlay } from "@/components/editor/OrientationPickerOverlay/OrientationPickerOverlay";
import { OrientationSlot } from "@/components/shared/OrientationSlot/OrientationSlot";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getAnswerTargetId } from "@/utils/editor-dnd/getAnswerTargetId";
import { useDropTarget } from "@/utils/editor-dnd/useDropTarget";
import { useOrientationPicker } from "@/utils/menu/useOrientationPicker";
import { isBlank } from "@/utils/text/isBlank";

import type { MatchBlockProps } from "./MatchBlock.types";
import { MatchWeight } from "./MatchWeight/MatchWeight";

// One answer of a question's matching: its step mark, its text and its
// weight, over the slot of the orientations it supports. While a pill the
// answer does not hold is dragged over it, the whole block turns ash with a
// dashed primary edge. The plus opens the picker for the answer - a popover
// on a computer, a sheet on a phone - where any number can be ticked. An
// answer without orientations says it does not count.
export const MatchBlock = ({
  questionId,
  answer,
  groups,
  isFlagged,
  isPhone,
  onChange,
}: MatchBlockProps) => {
  const { t } = useLingui();
  const name = isBlank(answer.text) ? t`Odpowiedź bez treści` : answer.text;
  const ids = answer.orientations.map(({ id }) => id);
  const target = useDropTarget(
    getAnswerTargetId(questionId, answer.id),
    name,
    ids,
  );
  const picker = useOrientationPicker();
  const { setNodeRef } = target;
  const { areaRef } = picker;
  const setBlock = useCallback(
    (element: HTMLLIElement | null) => {
      setNodeRef(element);
      areaRef.current = element;
    },
    [setNodeRef, areaRef],
  );
  const edge = target.isOver
    ? "border-2 border-dashed border-gi-primary bg-gi-ash p-[9px]"
    : isFlagged
      ? "border-2 border-gi-red p-[9px]"
      : "border border-gi-ash p-2.5";

  return (
    <li
      ref={setBlock}
      className={`relative flex flex-col gap-2 rounded-xl ${edge} ${TINT_CLASS_NAME}`}
    >
      <div className="flex items-center gap-2">
        <AnswerStepIcon step={answer.step} size="small" />
        <p
          className={`min-w-0 flex-1 text-base leading-4.75 font-bold wrap-break-word ${isBlank(answer.text) ? "text-gi-primary/45" : "text-gi-primary"}`}
        >
          {name}
        </p>
        <MatchWeight weight={answer.weight} />
      </div>
      <div className="flex flex-col gap-1.5">
        <OrientationSlot
          orientations={answer.orientations}
          isDropTarget={target.isOver}
          targetName={name}
          onAdd={picker.open}
          onRemove={(id) => onChange(ids.filter((each) => each !== id))}
        />
        {ids.length === 0 && (
          <p className="text-sm leading-4.5 text-gi-primary/60">
            <Trans>Nie wpływa na wynik</Trans>
          </p>
        )}
      </div>
      {picker.isOpen && (
        <OrientationPickerOverlay
          pickerRef={picker.pickerRef}
          align="start"
          targetName={name}
          groups={groups}
          excludedIds={[]}
          selectedIds={ids}
          isSingle={false}
          isPhone={isPhone}
          onDone={(picked) => {
            onChange(picked);
            picker.close();
          }}
          onClose={picker.close}
        />
      )}
    </li>
  );
};
