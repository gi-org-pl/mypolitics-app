import { useLingui } from "@lingui/react/macro";

import dragHandleIcon from "@/assets/icons/drag-handle.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { ModuleHandleProps } from "./ModuleHandle.types";

// The grip at the start of a module's head ("="): a drag moves the module
// within its column, and so do the keyboard's arrows on it.
export const ModuleHandle = ({ name, handleProps }: ModuleHandleProps) => {
  const { t } = useLingui();

  return (
    <button
      type="button"
      {...handleProps}
      aria-label={t`Przenieś moduł: ${name}`}
      className={`flex h-8 w-6 shrink-0 cursor-grab touch-none items-center justify-center rounded-lg text-gi-primary hover:bg-gi-ash active:cursor-grabbing ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME} ${EDIT_ONLY_CLASS_NAME}`}
    >
      <span
        aria-hidden
        className={`${BUTTON_ICON_MASK_CLASS_NAME} h-2 w-3.5 mask-contain`}
        style={getIconMaskStyle(dragHandleIcon)}
      />
    </button>
  );
};
