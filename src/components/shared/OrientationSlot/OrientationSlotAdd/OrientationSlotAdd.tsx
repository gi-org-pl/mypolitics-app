import { useLingui } from "@lingui/react/macro";

import plusIcon from "@/assets/icons/plus.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { OrientationSlotAddProps } from "./OrientationSlotAdd.types";

// The empty place of a slot: a dashed pill with a plus. It reads
// "Orientacja" while the slot is empty, and is a compact circle after pills.
export const OrientationSlotAdd = ({
  isWide,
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
      className={`flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-dashed border-gi-gray text-gi-primary hover:bg-gi-ash ${isWide ? "px-3" : "w-10"} ${FOCUS_CLASS_NAME}`}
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
