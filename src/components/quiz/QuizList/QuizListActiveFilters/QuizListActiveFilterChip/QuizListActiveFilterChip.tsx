import { useLingui } from "@lingui/react/macro";

import closeIcon from "@/assets/icons/close.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { QuizListActiveFilterChipProps } from "./QuizListActiveFilterChip.types";

// One chosen option of the filters as a small light pill ("Wynik:
// Tożsamość ×"); pressing it takes the option back.
export const QuizListActiveFilterChip = ({
  label,
  onRemove,
}: QuizListActiveFilterChipProps) => {
  const { t } = useLingui();

  return (
    <button
      type="button"
      aria-label={t`Usuń filtr ${label}`}
      onClick={onRemove}
      className={`flex h-7 items-center gap-1 rounded-full bg-gi-ash pr-2 pl-2.5 text-xs leading-4 font-bold text-gi-primary transition-colors duration-200 hover:bg-gi-light-gray-dark forced-colors:border ${FOCUS_CLASS_NAME}`}
    >
      {label}
      <span
        aria-hidden="true"
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
        style={getIconMaskStyle(closeIcon)}
      />
    </button>
  );
};
