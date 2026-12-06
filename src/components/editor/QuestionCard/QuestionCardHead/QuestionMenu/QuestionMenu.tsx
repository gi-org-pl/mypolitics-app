import { useLingui } from "@lingui/react/macro";

import dotsIcon from "@/assets/icons/dots.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";
import { useMenuPopover } from "@/utils/menu/useMenuPopover";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { QuestionMenuProps } from "./QuestionMenu.types";
import { QuestionMenuList } from "./QuestionMenuList/QuestionMenuList";
import { getQuestionMenuItems } from "./utils/getQuestionMenuItems";

// The round ⋯ at the end of a question card's top row, and what else can be
// done with the question: duplicate it, move it to another category, delete
// it. On a computer the menu hangs under the button; on a phone it is a
// sheet from the bottom.
export const QuestionMenu = ({
  number,
  canMove,
  onDuplicate,
  onMove,
  onDelete,
}: QuestionMenuProps) => {
  const { t, i18n } = useLingui();
  const menu = useMenuPopover();
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);

  return (
    <div className="relative shrink-0" onKeyDown={menu.onKeyDown}>
      <button
        ref={menu.buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={menu.isOpen}
        aria-controls={menu.isOpen ? menu.menuId : undefined}
        aria-label={t`Więcej: pytanie ${number}`}
        onClick={menu.toggle}
        className={`flex size-10 cursor-pointer items-center justify-center rounded-full text-gi-primary hover:bg-gi-ash ${menu.isOpen ? "bg-gi-ash" : ""} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        <span
          aria-hidden
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
          style={getIconMaskStyle(dotsIcon)}
        />
      </button>
      {menu.isOpen && (
        <QuestionMenuList
          menuId={menu.menuId}
          menuRef={menu.menuRef}
          title={t`Pytanie ${number}`}
          items={getQuestionMenuItems(i18n, {
            canMove,
            onDuplicate,
            onMove,
            onDelete,
          })}
          isSheet={isPhone}
          onClose={menu.close}
        />
      )}
    </div>
  );
};
