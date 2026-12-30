import bookIcon from "@/assets/icons/book.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { useOpenGlossary } from "@/utils/glossary/useOpenGlossary";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { GlossaryTermProps } from "./GlossaryTerm.types";

// A word of the editor that the glossary explains: underlined with dashes,
// with a book beside it; the dashes darken under the pointer. A press opens the glossary on its entry.
export const GlossaryTerm = ({ entryId, children }: GlossaryTermProps) => {
  const openGlossary = useOpenGlossary();

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openGlossary(entryId)}
      className={`group inline-flex items-center gap-1 rounded-sm font-bold text-gi-primary ${FOCUS_CLASS_NAME}`}
    >
      <span
        className={`border-b-[1.5px] border-dashed border-gi-primary/45 pb-0.5 group-hover:border-gi-primary ${TINT_CLASS_NAME}`}
      >
        {children}
      </span>
      <span
        aria-hidden
        className={`${ICON_MASK_CLASS_NAME} size-4 shrink-0 mask-contain`}
        style={getIconMaskStyle(bookIcon)}
      />
    </button>
  );
};
