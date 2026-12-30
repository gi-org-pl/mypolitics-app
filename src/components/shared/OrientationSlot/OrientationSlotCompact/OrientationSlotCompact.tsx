import { useLingui } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { OrientationAvatar } from "../../OrientationAvatar/OrientationAvatar";
import { SlotPlus } from "../SlotPlus/SlotPlus";
import type { OrientationSlotCompactProps } from "./OrientationSlotCompact.types";

// An axis end on a phone: the orientation's round avatar, or a round dashed
// plus while the end is empty. No name and no remove: a tap opens the
// picker, where the orientation is changed or removed. While a pill is
// dragged over it, the plus takes the drop state of the wide slot, and an
// avatar gets a dashed ring.
export const OrientationSlotCompact = ({
  orientation,
  onAdd,
  isDropTarget,
  targetName,
}: OrientationSlotCompactProps) => {
  const { t } = useLingui();
  const name = toSingleLine(orientation?.name);
  const label = orientation
    ? t`Zmień orientację: ${name}`
    : targetName
      ? t`Dodaj orientację: ${targetName}`
      : t`Dodaj orientację`;

  return (
    <button
      type="button"
      data-testid="orientation-slot-compact"
      onClick={onAdd}
      aria-label={label}
      title={label}
      className={`flex size-10 shrink-0 items-center justify-center rounded-full ${orientation ? `hover:brightness-90 ${isDropTarget ? "outline-2 outline-offset-2 outline-dashed outline-gi-primary" : ""}` : `${EDIT_ONLY_CLASS_NAME} border-dashed text-gi-primary ${isDropTarget ? "border-2 border-gi-primary bg-gi-ash" : "border-[1.5px] border-gi-gray bg-white hover:bg-gi-ash"}`} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      {orientation ? (
        <OrientationAvatar
          imageUrl={orientation.imageUrl}
          avatar={orientation.avatar}
          color={orientation.color}
          size="large"
        />
      ) : (
        <SlotPlus isDropTarget={isDropTarget} />
      )}
    </button>
  );
};
