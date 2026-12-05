import type { Button } from "@gi-org-pl/athena";
import type { ComponentProps } from "react";

import type { ActionShortcutKey } from "@/types/shortcuts";

export interface SurveyShortcutButtonProps
  extends Omit<ComponentProps<typeof Button>, "ref"> {
  shortcut: ActionShortcutKey; // the key that presses the button
  hintPlacement?: "inline" | "below"; // where the key shows while Ctrl or Meta is held: after the label, or over the bottom edge of an icon button. Default: inline
}
