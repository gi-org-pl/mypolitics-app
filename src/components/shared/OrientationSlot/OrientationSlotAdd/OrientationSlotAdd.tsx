import { useLingui } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";

import { SlotPlus } from "../SlotPlus/SlotPlus";
import type { OrientationSlotAddProps } from "./OrientationSlotAdd.types";

// The empty place of a slot: a dashed pill with a plus in a grey circle. It
// reads "Orientacja" while the slot is empty, and is a compact circle after
// pills. While a pill is dragged over the slot, it is where the pill lands:
// its dashed edge turns dark and thick on a grey tint.
export const OrientationSlotAdd = ({
  isWide,
  isDropTarget = false,
  onAdd,
  targetName,
}: OrientationSlotAddProps) => {
  const { t } = useLingui();
  const label = targetName
    ? t`Dodaj orientację: ${targetName}`
    : t`Dodaj orientację`;

  return (
    <button
      type="button"
      onClick={onAdd}
      aria-label={isWide ? undefined : label}
      title={isWide ? undefined : label}
      className={`${EDIT_ONLY_CLASS_NAME} flex h-10 shrink-0 items-center gap-2 rounded-full border-dashed p-1 text-gi-primary ${isDropTarget ? "border-2 border-gi-primary bg-gi-ash" : "border-[1.5px] border-gi-gray bg-white hover:bg-gi-ash"} ${isWide ? "pe-3.5" : "w-10 justify-center"} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      <SlotPlus isDropTarget={isDropTarget} />
      {isWide && (
        <span className="text-base leading-4.75 font-bold text-gi-primary/60">
          <span className="sr-only">{label}</span>
          <span aria-hidden="true">{t`Orientacja`}</span>
        </span>
      )}
    </button>
  );
};
