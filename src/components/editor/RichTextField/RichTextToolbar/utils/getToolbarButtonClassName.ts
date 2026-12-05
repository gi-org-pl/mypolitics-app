import { FOCUS_CLASS_NAME } from "@/constants/focus";

// A 32 px format button of the toolbar, tinted while its format is on.
export const getToolbarButtonClassName = (isActive: boolean): string =>
  `flex size-8 items-center justify-center rounded-lg text-base leading-5 text-gi-primary hover:bg-gi-ash ${isActive ? "bg-gi-ash" : ""} ${FOCUS_CLASS_NAME}`;
