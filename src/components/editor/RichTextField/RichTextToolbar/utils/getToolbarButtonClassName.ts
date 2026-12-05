import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TINT_CLASS_NAME } from "@/constants/motion";

// A 32 px format button of the toolbar, tinted while its format is on; the
// tint fades in and out.
export const getToolbarButtonClassName = (isActive: boolean): string =>
  `flex size-8 items-center justify-center rounded-lg text-base leading-5 text-gi-primary hover:bg-gi-ash ${isActive ? "bg-gi-ash" : ""} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`;
