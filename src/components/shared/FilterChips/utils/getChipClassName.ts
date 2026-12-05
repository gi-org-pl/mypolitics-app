import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TINT_CLASS_NAME } from "@/constants/motion";

// The look of a filter chip: filled when pressed, outlined when not.
export const getChipClassName = (isActive: boolean): string =>
  `flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm leading-5 font-bold ${isActive ? "bg-gi-primary text-white" : "border border-gi-light-gray-dark text-gi-primary hover:bg-gi-ash"} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`;
