import { useLingui } from "@lingui/react/macro";

import plusIcon from "@/assets/icons/plus.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { OrientationAvatar } from "../../OrientationAvatar/OrientationAvatar";
import type { OrientationSlotCompactProps } from "./OrientationSlotCompact.types";

// An axis end on a phone: the orientation's round avatar, or a round dashed
// plus while the end is empty. No name and no remove: a tap opens the
// picker, where the orientation is changed or removed.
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
      className={`flex size-10 shrink-0 items-center justify-center rounded-full ${orientation ? "" : "border border-dashed border-gi-gray text-gi-primary"} ${isDropTarget ? "outline-2 outline-offset-2 outline-dashed outline-gi-primary" : ""} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      {orientation ? (
        <OrientationAvatar
          imageUrl={orientation.imageUrl}
          avatar={orientation.avatar}
          color={orientation.color}
          size="large"
        />
      ) : (
        <span
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
          style={getIconMaskStyle(plusIcon)}
        />
      )}
    </button>
  );
};
