import { Link } from "react-router";

import {
  MENU_ITEM_CLASS_NAME,
  MENU_ITEM_TEXT_CLASS_NAMES,
} from "@/constants/menu";

import type { ActionMenuOptionProps } from "./ActionMenuOption.types";
import { ActionMenuOptionContent } from "./ActionMenuOptionContent/ActionMenuOptionContent";

// One item of a menu: a link that leaves the page, or a button that closes
// the menu before it acts. The link of the page it stands on is the current
// one, filled and in bold, and only closes the menu. A dangerous one is red.
export const ActionMenuOption = ({ item, onClose }: ActionMenuOptionProps) => {
  const className = `${MENU_ITEM_CLASS_NAME} ${MENU_ITEM_TEXT_CLASS_NAMES[item.isDanger ? "danger" : "default"]}`;
  const content = <ActionMenuOptionContent item={item} />;

  return item.to === undefined ? (
    <button
      type="button"
      role="menuitem"
      onClick={() => {
        onClose();
        item.onSelect?.();
      }}
      className={className}
    >
      {content}
    </button>
  ) : (
    <Link
      role="menuitem"
      to={item.to}
      aria-current={item.isCurrent ? "page" : undefined}
      onClick={onClose}
      className={`${className} aria-[current=page]:bg-gi-ash aria-[current=page]:font-bold`}
    >
      {content}
    </Link>
  );
};
