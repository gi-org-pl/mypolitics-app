import { Trans, useLingui } from "@lingui/react/macro";

import chevronIcon from "@/assets/icons/chevron-down.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME, TURN_CLASS_NAME } from "@/constants/motion";
import { MY_QUIZZES_SORT_LABELS } from "@/constants/my-quizzes";
import { useMenuPopover } from "@/utils/menu/useMenuPopover";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { MyQuizzesSortProps } from "./MyQuizzesSort.types";
import { MyQuizzesSortOptions } from "./MyQuizzesSortOptions/MyQuizzesSortOptions";

// "Sortuj: Według statusu" and the menu of orders it opens, under it and
// aligned to its right edge. From the tablet up only: a phone's list keeps
// the order by status.
export const MyQuizzesSort = ({ sort, onChange }: MyQuizzesSortProps) => {
  const { i18n } = useLingui();
  const menu = useMenuPopover();

  return (
    <div
      className="relative hidden shrink-0 md:block"
      onKeyDown={menu.onKeyDown}
    >
      <button
        ref={menu.buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={menu.isOpen}
        aria-controls={menu.isOpen ? menu.menuId : undefined}
        onClick={menu.toggle}
        className={`flex h-10 cursor-pointer items-center gap-2 rounded-full border border-gi-primary/20 bg-white px-3.5 text-sm leading-5 font-bold whitespace-nowrap text-gi-primary hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        <span className="font-normal">
          <Trans>Sortuj:</Trans>
        </span>{" "}
        {i18n._(MY_QUIZZES_SORT_LABELS[sort])}
        <span
          aria-hidden="true"
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain ${TURN_CLASS_NAME} ${menu.isOpen ? "rotate-180" : ""}`}
          style={getIconMaskStyle(chevronIcon)}
        />
      </button>
      {menu.isOpen && (
        <MyQuizzesSortOptions
          menuId={menu.menuId}
          menuRef={menu.menuRef}
          sort={sort}
          onPick={(picked) => {
            onChange(picked);
            menu.close();
          }}
        />
      )}
    </div>
  );
};
