import { useLingui } from "@lingui/react/macro";

import trashIcon from "@/assets/icons/trash.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { CategoryDeleteProps } from "./CategoryDelete.types";

// The red-ringed trash at the end of a category's row; it asks for the
// shared delete confirmation.
export const CategoryDelete = ({ name, onDelete }: CategoryDeleteProps) => {
  const { t } = useLingui();

  return (
    <button
      type="button"
      aria-label={t`Usuń kategorię: ${name}`}
      onClick={onDelete}
      className={`flex size-11 shrink-0 items-center justify-center rounded-full border border-gi-red/40 text-gi-red hover:bg-gi-red/10 ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      <span
        aria-hidden
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4.5 mask-contain`}
        style={getIconMaskStyle(trashIcon)}
      />
    </button>
  );
};
