import { useLingui } from "@lingui/react/macro";

import closeIcon from "@/assets/icons/close.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { OrientationPillRemoveProps } from "./OrientationPillRemove.types";

// The remove button of a placed pill: a 32 px target, the cross drawn at
// 12 px inside the 20 px icon frame of the design.
export const OrientationPillRemove = ({
  name,
  onRemove,
}: OrientationPillRemoveProps) => {
  const { t } = useLingui();

  return (
    <button
      type="button"
      aria-label={t`Usuń: ${name}`}
      onClick={onRemove}
      className={`flex size-8 shrink-0 items-center justify-center rounded-full text-gi-primary hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      <span
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
        style={getIconMaskStyle(closeIcon)}
      />
    </button>
  );
};
