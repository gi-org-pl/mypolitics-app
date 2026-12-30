import { useLingui } from "@lingui/react/macro";

import bookIcon from "@/assets/icons/book.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { useOpenGlossary } from "@/utils/glossary/useOpenGlossary";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { GlossaryButtonProps } from "./GlossaryButton.types";

// "Słowniczek" in the editor's header: opens the glossary on the full list.
// Under the pointer its label is underlined; the icon alone turns grey.
export const GlossaryButton = ({
  isCompactOnPhone = false,
}: GlossaryButtonProps) => {
  const { t } = useLingui();
  const openGlossary = useOpenGlossary();

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openGlossary()}
      className={`flex h-10 items-center gap-2 rounded-full text-base leading-5 font-bold text-gi-primary underline-offset-2 hover:underline ${isCompactOnPhone ? `w-10 shrink-0 justify-center max-md:hover:bg-gi-ash md:w-auto ${TINT_CLASS_NAME}` : ""} ${FOCUS_CLASS_NAME}`}
    >
      <span
        aria-hidden
        className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain`}
        style={getIconMaskStyle(bookIcon)}
      />
      <span className={isCompactOnPhone ? "sr-only md:not-sr-only" : ""}>
        {t`Słowniczek`}
      </span>
    </button>
  );
};
