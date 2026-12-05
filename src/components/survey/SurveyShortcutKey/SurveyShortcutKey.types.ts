import type { ActionShortcutKey } from "@/types/shortcuts";

export interface SurveyShortcutKeyProps {
  shortcut: ActionShortcutKey;
  placement?: "inline" | "below"; // in the flow of its control, or over the middle of the bottom edge of the nearest positioned box. Default: inline
}
