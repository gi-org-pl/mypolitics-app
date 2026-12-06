import { Trans } from "@lingui/react/macro";

import plusIcon from "@/assets/icons/plus.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { CategoryAddProps } from "./CategoryAdd.types";

// "Dodaj kategorię" at the end of the panel, dashed like the other add
// actions of the editor.
export const CategoryAdd = ({ onAdd }: CategoryAddProps) => (
  <button
    type="button"
    onClick={onAdd}
    className={`flex h-12 w-full shrink-0 items-center gap-2 rounded-2xl border border-dashed border-gi-light-gray-dark px-4 text-base leading-5 font-bold text-gi-primary hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
  >
    <span
      aria-hidden
      className={`${ICON_MASK_CLASS_NAME} size-2.5 mask-contain`}
      style={getIconMaskStyle(plusIcon)}
    />
    <Trans>Dodaj kategorię</Trans>
  </button>
);
