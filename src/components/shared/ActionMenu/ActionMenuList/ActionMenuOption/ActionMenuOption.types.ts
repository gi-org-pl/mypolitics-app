import type { ActionMenuItem } from "../../ActionMenu.types";

export interface ActionMenuOptionProps {
  item: ActionMenuItem;
  onClose: () => void;
}
