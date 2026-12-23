import { useLingui } from "@lingui/react/macro";

import chevronIcon from "@/assets/icons/chevron-down.svg";
import { CategoryMenu } from "@/components/editor/CategoryMenu/CategoryMenu";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME, TURN_CLASS_NAME } from "@/constants/motion";
import { useCategoryName } from "@/utils/editor/useCategoryName";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { QuestionCategoryProps } from "./QuestionCategory.types";

// The category of a question as a pill in its card's top row, and the menu
// it opens: the quiz's categories and "no category". Picking one moves the
// question there and closes the menu. A question without a category says
// so in plain grey.
export const QuestionCategory = ({
  number,
  categoryId,
  categories,
  menu,
  isDisabled,
  onPick,
}: QuestionCategoryProps) => {
  const { t } = useLingui();
  const toName = useCategoryName();
  const category = categories.find(({ id }) => id === categoryId);
  const name = toName(category);

  return (
    <div
      className="relative inline-flex max-w-[50%] shrink-0"
      onKeyDown={menu.onKeyDown}
    >
      <button
        ref={menu.buttonRef}
        type="button"
        disabled={isDisabled}
        aria-haspopup="menu"
        aria-expanded={menu.isOpen}
        aria-controls={menu.isOpen ? menu.menuId : undefined}
        aria-label={t`Kategoria pytania ${number}: ${name}`}
        title={name}
        onClick={menu.toggle}
        className={`flex h-8 max-w-full items-center gap-1.5 rounded-full border bg-white px-2.5 text-sm leading-4.5 text-gi-primary enabled:cursor-pointer enabled:hover:bg-gi-ash ${menu.isOpen ? "border-gi-primary" : "border-gi-dark-ash"} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        <span
          className={`truncate ${category ? "font-bold" : "font-normal text-gi-dark-gray"}`}
        >
          {name}
        </span>
        {!isDisabled && (
          <span
            aria-hidden
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-2.5 shrink-0 mask-contain ${TURN_CLASS_NAME} ${menu.isOpen ? "rotate-180" : ""}`}
            style={getIconMaskStyle(chevronIcon)}
          />
        )}
      </button>
      {menu.isOpen && (
        <CategoryMenu
          menuId={menu.menuId}
          menuRef={menu.menuRef}
          label={t`Kategoria pytania ${number}`}
          categories={categories}
          categoryId={category?.id ?? null}
          onPick={(id) => {
            onPick(id);
            menu.close();
          }}
        />
      )}
    </div>
  );
};
