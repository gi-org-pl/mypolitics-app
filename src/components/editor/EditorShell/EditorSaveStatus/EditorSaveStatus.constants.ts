import { FOCUS_CLASS_NAME } from "@/constants/focus";

// "Ponów" and "Eksportuj" in the status line: bold underlined words in the
// line's own size, not buttons that would make the line taller.
export const ACTION_CLASS_NAME = `rounded-sm font-bold text-gi-primary underline underline-offset-2 ${FOCUS_CLASS_NAME}`;
