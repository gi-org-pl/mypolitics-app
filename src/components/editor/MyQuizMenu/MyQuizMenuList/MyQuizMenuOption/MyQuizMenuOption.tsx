import { Link } from "react-router";

import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { MY_QUIZ_MENU_ITEM_CLASS_NAME } from "@/constants/my-quizzes";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { MyQuizMenuOptionProps } from "./MyQuizMenuOption.types";

// One item of a quiz's "more" menu with its icon: a link that leaves the
// list, or a button that closes the menu before it acts.
export const MyQuizMenuOption = ({ item, onClose }: MyQuizMenuOptionProps) => {
  const icon = (
    <span
      aria-hidden="true"
      className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
      style={getIconMaskStyle(item.icon)}
    />
  );

  return item.to === undefined ? (
    <button
      type="button"
      role="menuitem"
      onClick={() => {
        onClose();
        item.onSelect?.();
      }}
      className={MY_QUIZ_MENU_ITEM_CLASS_NAME}
    >
      {icon}
      {item.label}
    </button>
  ) : (
    <Link to={item.to} role="menuitem" className={MY_QUIZ_MENU_ITEM_CLASS_NAME}>
      {icon}
      {item.label}
    </Link>
  );
};
