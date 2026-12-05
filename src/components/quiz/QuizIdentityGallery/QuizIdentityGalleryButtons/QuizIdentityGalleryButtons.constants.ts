import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";

// A 48 px outlined icon button, faded while it has nowhere to go, and its
// 16 px arrow drawn through the icon mask.
export const BUTTON_CLASS_NAME = `size-12 hover:bg-gi-primary/10 disabled:opacity-40 ${FOCUS_CLASS_NAME}`;
export const ICON_CLASS_NAME = `${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`;
