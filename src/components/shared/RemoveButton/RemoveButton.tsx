import { useLingui } from "@lingui/react/macro";

import closeIcon from "@/assets/icons/close.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { RemoveButtonProps } from "./RemoveButton.types";

// The remove button of an item placed somewhere - a pill on an axis end, a
// language of the quiz: a 32 px target, the cross drawn at
// 12 px inside the 20 px icon frame of the design.
export const RemoveButton = ({ name, onRemove }: RemoveButtonProps) => {
  const { t } = useLingui();

  return (
    <button
      type="button"
      aria-label={t`Usuń: ${name}`}
      onClick={onRemove}
      className={`flex size-8 shrink-0 items-center justify-center rounded-full text-gi-primary hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME} ${EDIT_ONLY_CLASS_NAME}`}
    >
      <span
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
        style={getIconMaskStyle(closeIcon)}
      />
    </button>
  );
};
