import { useLingui } from "@lingui/react/macro";

import closeIcon from "@/assets/icons/close.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { QuizListActiveFilterChipProps } from "./QuizListActiveFilterChip.types";

// One chosen option of the filters as a light 32 px pill ("Wynik:
// Tożsamość" and a small round cross); pressing it takes the option back.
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
      className={`flex h-8 items-center gap-2 rounded-full bg-gi-ash pr-1.5 pl-3 text-sm leading-5 font-bold text-gi-primary transition-colors duration-200 hover:bg-gi-light-gray-dark forced-colors:border ${FOCUS_CLASS_NAME}`}
    >
      {label}
      <span
        aria-hidden="true"
        className="flex size-5 items-center justify-center rounded-full bg-gi-light-gray-dark/60"
      >
        <span
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-2.5 mask-contain`}
          style={getIconMaskStyle(closeIcon)}
        />
      </span>
    </button>
  );
};
