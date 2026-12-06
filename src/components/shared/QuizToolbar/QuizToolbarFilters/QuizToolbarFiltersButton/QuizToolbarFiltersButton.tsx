import { Trans, useLingui } from "@lingui/react/macro";

import alignLeftIcon from "@/assets/icons/align-left.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import {
  ACTIVE_BUTTON_CLASS_NAME,
  BUTTON_CLASS_NAME,
  COUNT_CLASS_NAME,
  IDLE_BUTTON_CLASS_NAME,
} from "./QuizToolbarFiltersButton.constants";
import type { QuizToolbarFiltersButtonProps } from "./QuizToolbarFiltersButton.types";

// "Filtry": opens and closes the filters, and shows how many of their
// options are chosen. On a phone only its icon is seen; the name stays for
// assistive technology.
export const QuizToolbarFiltersButton = ({
  ref,
  count,
  isOpen,
  controls,
  onClick,
}: QuizToolbarFiltersButtonProps) => {
  const { t } = useLingui();

  return (
    <button
      ref={ref}
      type="button"
      aria-expanded={isOpen}
      aria-controls={isOpen ? controls : undefined}
      onClick={onClick}
      className={`${BUTTON_CLASS_NAME} ${count > 0 ? ACTIVE_BUTTON_CLASS_NAME : IDLE_BUTTON_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      <span
        aria-hidden="true"
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
        style={getIconMaskStyle(alignLeftIcon)}
      />
      <span className="max-md:sr-only">
        <Trans>Filtry</Trans>
      </span>
      {count > 0 && (
        <>
          <span aria-hidden="true" className={COUNT_CLASS_NAME}>
            {count}
          </span>
          <span className="sr-only">{t`, wybrane: ${count}`}</span>
        </>
      )}
    </button>
  );
};
