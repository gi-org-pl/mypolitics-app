import type { RefObject } from "react";

import type { ActionMenuItem, ActionMenuLayout } from "../ActionMenu.types";

export interface ActionMenuListProps {
  menuId: string;
  menuRef: RefObject<HTMLDivElement | null>;
  title: string; // what they are on: names the menu, and heads the sheet
  items: ActionMenuItem[];
  layout: ActionMenuLayout;
  isFromStart?: boolean; // a popover on the button's left edge, not its right one
  onClose: () => void;
}
