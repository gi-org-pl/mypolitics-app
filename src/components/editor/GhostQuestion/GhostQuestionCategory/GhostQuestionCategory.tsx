import { useLingui } from "@lingui/react/macro";

import chevronIcon from "@/assets/icons/chevron-down.svg";
import { CategoryMenu } from "@/components/editor/CategoryMenu/CategoryMenu";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME, TURN_CLASS_NAME } from "@/constants/motion";
import { useCategoryName } from "@/utils/editor/useCategoryName";
import { useMenuPopover } from "@/utils/menu/useMenuPopover";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { GhostQuestionCategoryProps } from "./GhostQuestionCategory.types";

// The dashed category pill of the outline question: "Kategoria" until the
// new question has one, then its name. It opens the quiz's categories and
// "no category"; a quiz without categories has nothing to pick, so the pill
// is off there.
export const GhostQuestionCategory = ({
  categories,
  categoryId,
  onPick,
}: GhostQuestionCategoryProps) => {
  const { t } = useLingui();
  const toName = useCategoryName();
  const menu = useMenuPopover();
  const category = categories.find(({ id }) => id === categoryId);
  const name = toName(category);
  const isDisabled = categories.length === 0;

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
        aria-label={t`Kategoria nowego pytania: ${name}`}
        title={category && name}
        onClick={menu.toggle}
        className={`flex h-8 max-w-full items-center gap-1.5 rounded-full border px-2.5 text-sm leading-4.5 font-bold enabled:hover:bg-gi-ash ${category ? "text-gi-primary" : "text-gi-primary/45"} ${menu.isOpen ? "border-solid border-gi-primary" : "border-dashed border-gi-gray"} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        <span className="truncate">{category ? name : t`Kategoria`}</span>
        <span
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-2.5 mask-contain ${TURN_CLASS_NAME} ${menu.isOpen ? "rotate-180" : ""}`}
          style={getIconMaskStyle(chevronIcon)}
        />
      </button>
      {menu.isOpen && (
        <CategoryMenu
          menuId={menu.menuId}
          menuRef={menu.menuRef}
          label={t`Kategoria nowego pytania`}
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
