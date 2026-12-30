import { useLingui } from "@lingui/react/macro";

import plusIcon from "@/assets/icons/plus.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AdminQuizSlugSuggestionProps } from "./AdminQuizSlugSuggestion.types";

// The address proposed from the title, as the pill of the topics but with a
// dashed edge and a plus instead of a check: not in the list yet. One press
// adds it. On a phone it is the slug alone, as in the list. A save running
// fades it.
export const AdminQuizSlugSuggestion = ({
  slug,
  isDisabled,
  onAdd,
}: AdminQuizSlugSuggestionProps) => {
  const { t } = useLingui();
  const path = PATHS.quiz(slug);

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-label={t`Dodaj adres: ${path}`}
      onClick={onAdd}
      className={`flex min-h-9 max-w-full items-center gap-1.5 self-start rounded-full border border-dashed border-gi-primary/40 bg-white px-3 py-1.5 text-start text-sm leading-5 font-bold wrap-anywhere text-gi-primary transition-colors duration-200 enabled:cursor-pointer enabled:hover:bg-gi-ash ${isDisabled ? "cursor-not-allowed opacity-40" : ""} ${FOCUS_CLASS_NAME}`}
    >
      <span
        aria-hidden="true"
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
        style={getIconMaskStyle(plusIcon)}
      />
      <span className="min-w-0">
        <span className="max-sm:sr-only">{PATHS.quiz("")}</span>
        {slug}
      </span>
    </button>
  );
};
