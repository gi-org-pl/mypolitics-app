import { useLingui } from "@lingui/react/macro";

import dotsIcon from "@/assets/icons/dots.svg";
import spinnerIcon from "@/assets/icons/spinner-ring.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { useMenuPopover } from "@/utils/menu/useMenuPopover";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { MyQuizMenuProps } from "./MyQuizMenu.types";
import { MyQuizMenuList } from "./MyQuizMenuList/MyQuizMenuList";
import { getMyQuizMenuItems } from "./utils/getMyQuizMenuItems";

// The round "more" button of a quiz of the author's list - where the quiz
// card has its play mark - and the menu of what else can be done with the
// quiz. It stands above the card's stretched link, so pressing it never
// opens the quiz. While a task on the quiz runs, the button turns and waits.
export const MyQuizMenu = ({
  quiz,
  layout,
  isBusy = false,
  handlers,
}: MyQuizMenuProps) => {
  const { t, i18n } = useLingui();
  const menu = useMenuPopover();
  const title = quiz.title ?? t`Bez tytułu`;

  return (
    <div className="relative z-10 shrink-0" onKeyDown={menu.onKeyDown}>
      <button
        ref={menu.buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={menu.isOpen}
        aria-controls={menu.isOpen ? menu.menuId : undefined}
        aria-label={t`Więcej: ${title}`}
        aria-busy={isBusy}
        disabled={isBusy}
        onClick={menu.toggle}
        className={`flex size-10 cursor-pointer items-center justify-center rounded-full bg-white text-gi-primary hover:bg-gi-ash disabled:cursor-progress ${layout === "row" ? "border border-gi-primary/20" : ""} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        {isBusy ? (
          <img
            src={spinnerIcon}
            alt=""
            className="size-5 max-w-none animate-spin motion-reduce:animate-none"
          />
        ) : (
          <span
            aria-hidden="true"
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-5 mask-contain`}
            style={getIconMaskStyle(dotsIcon)}
          />
        )}
      </button>
      {menu.isOpen && (
        <MyQuizMenuList
          menuId={menu.menuId}
          menuRef={menu.menuRef}
          title={title}
          items={getMyQuizMenuItems(quiz, i18n, handlers)}
          layout={layout}
          onClose={menu.close}
        />
      )}
    </div>
  );
};
