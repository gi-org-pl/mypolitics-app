import gripIcon from "@/assets/icons/grip.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { EditorGripProps } from "./EditorGrip.types";

// The six dots at the start of an item of a sortable list - an answer, an
// axis: a drag moves the item, and so do the keyboard's arrows on it. The
// sortable list names it for a screen reader.
export const EditorGrip = ({ handleProps }: EditorGripProps) => (
  <button
    type="button"
    {...handleProps}
    className={`flex h-10 w-6 shrink-0 cursor-grab items-center justify-center rounded-lg text-gi-gray hover:text-gi-primary ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME} ${EDIT_ONLY_CLASS_NAME}`}
  >
    <span
      aria-hidden
      className={`${ICON_MASK_CLASS_NAME} h-4 w-3 mask-contain`}
      style={getIconMaskStyle(gripIcon)}
    />
  </button>
);
