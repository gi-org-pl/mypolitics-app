import { useLingui } from "@lingui/react/macro";

import plusIcon from "@/assets/icons/plus.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { OrientationSlotAddProps } from "./OrientationSlotAdd.types";

// The empty place of a slot: a dashed pill with a plus. It reads
// "Orientacja" while the slot is empty, and is a compact circle after pills.
// While a pill is dragged over the slot, it is where the pill lands: its
// dashed edge turns dark and thick.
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
      className={`flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border-dashed text-gi-primary hover:bg-gi-ash ${isDropTarget ? "border-2 border-gi-primary bg-gi-blue-lightest" : "border border-gi-gray"} ${isWide ? "px-3" : "w-10"} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      <span
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
        style={getIconMaskStyle(plusIcon)}
      />
      {isWide && (
        <span className="text-base leading-6 font-bold">
          <span className="sr-only">{label}</span>
          <span aria-hidden="true">{t`Orientacja`}</span>
        </span>
      )}
    </button>
  );
};
