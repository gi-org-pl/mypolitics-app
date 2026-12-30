import { Trans } from "@lingui/react/macro";

import plusIcon from "@/assets/icons/plus.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { CanvasAddProps } from "./CanvasAdd.types";

// "Dodaj moduł" under the modules on a phone, dashed like the other add
// actions of the editor; on a computer the panel of the modules is beside
// the canvas instead.
export const CanvasAdd = ({ onAdd }: CanvasAddProps) => (
  <button
    type="button"
    onClick={onAdd}
    className={`flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-gi-light-gray-dark px-4 text-base leading-5 font-bold text-gi-primary hover:bg-white md:hidden ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME} ${EDIT_ONLY_CLASS_NAME}`}
  >
    <span
      aria-hidden
      className={`${ICON_MASK_CLASS_NAME} size-2.5 mask-contain`}
      style={getIconMaskStyle(plusIcon)}
    />
    <Trans>Dodaj moduł</Trans>
  </button>
);
