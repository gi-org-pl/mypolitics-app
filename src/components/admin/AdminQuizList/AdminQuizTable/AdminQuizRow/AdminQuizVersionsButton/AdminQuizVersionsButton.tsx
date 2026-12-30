import { useLingui } from "@lingui/react/macro";

import chevronIcon from "@/assets/icons/chevron-down.svg";
import copyIcon from "@/assets/icons/copy.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AdminQuizVersionsButtonProps } from "./AdminQuizVersionsButton.types";

// How many versions the project has; it opens them under the row. It stands
// above the link that covers the row.
export const AdminQuizVersionsButton = ({
  count,
  isOpen,
  controls,
  onClick,
}: AdminQuizVersionsButtonProps) => {
  const { t } = useLingui();

  return (
    <button
      type="button"
      aria-label={t`Wersje: ${count}`}
      title={t`Wersje: ${count}`}
      aria-expanded={isOpen}
      aria-controls={isOpen ? controls : undefined}
      onClick={onClick}
      className={`relative z-10 flex h-8 shrink-0 items-center gap-1 rounded-full px-2.5 text-[13px] leading-4 font-bold tabular-nums transition-colors max-md:h-10 max-md:px-3 xl:col-start-[versions] xl:row-start-1 xl:justify-self-start ${isOpen ? "bg-gi-primary text-white" : "bg-gi-ash text-gi-primary hover:bg-gi-dark-ash"} ${FOCUS_CLASS_NAME}`}
    >
      <span
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
        style={getIconMaskStyle(copyIcon)}
      />
      {count}
      <span
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-2.5 mask-contain ${isOpen ? "rotate-180" : ""}`}
        style={getIconMaskStyle(chevronIcon)}
      />
    </button>
  );
};
