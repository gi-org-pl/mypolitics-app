import { useLingui } from "@lingui/react/macro";

import eyeIcon from "@/assets/icons/eye.svg";
import eyeOffIcon from "@/assets/icons/eye-off.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { CategoryVisibilityProps } from "./CategoryVisibility.types";

// The eye of a category: open while the taker is offered the category,
// crossed out while it is hidden from them. A press switches it; a hidden
// category still counts in the result.
export const CategoryVisibility = ({
  name,
  isHidden,
  onChange,
}: CategoryVisibilityProps) => {
  const { t } = useLingui();

  return (
    <button
      type="button"
      aria-pressed={!isHidden}
      aria-label={t`Widoczna dla uczestnika: ${name}`}
      title={
        isHidden ? t`Ukryta przed uczestnikiem` : t`Widoczna dla uczestnika`
      }
      onClick={() => onChange(!isHidden)}
      className={`flex size-10 shrink-0 items-center justify-center rounded-full border border-gi-light-gray-dark bg-white text-gi-primary hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      <span
        aria-hidden
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-5 mask-contain`}
        style={getIconMaskStyle(isHidden ? eyeOffIcon : eyeIcon)}
      />
    </button>
  );
};
