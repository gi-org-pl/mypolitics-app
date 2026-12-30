import { useLingui } from "@lingui/react/macro";

import chevronIcon from "@/assets/icons/chevron-down.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME, TURN_CLASS_NAME } from "@/constants/motion";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import { useCategoryName } from "@/utils/editor/useCategoryName";
import { useMenuPopover } from "@/utils/menu/useMenuPopover";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { AxisCategoryProps } from "./AxisCategory.types";
import { AxisCategoryMenu } from "./AxisCategoryMenu/AxisCategoryMenu";

// The category of an axis as a pill beside its title, and the menu it opens:
// the quiz's categories, "no category" and the switch that makes the axis
// name the group of its category. Picking a category closes the menu; the
// switch keeps it open. An axis without a category names no group, so
// taking the category away also takes the switch off.
export const AxisCategory = ({
  categories,
  value,
  onChange,
}: AxisCategoryProps) => {
  const { t } = useLingui();
  const toName = useCategoryName();
  const menu = useMenuPopover();
  const category = categories.find(({ id }) => id === value.categoryId);
  const name = toName(category);

  return (
    <div className="relative inline-flex max-w-full" onKeyDown={menu.onKeyDown}>
      <button
        ref={menu.buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={menu.isOpen}
        aria-controls={menu.isOpen ? menu.menuId : undefined}
        aria-label={
          category && value.groupLead
            ? t`Kategoria osi: ${name}, ta oś nazywa grupę`
            : t`Kategoria osi: ${name}`
        }
        title={name}
        onClick={menu.toggle}
        className={`flex h-8 max-w-full items-center gap-1.5 rounded-full border bg-white px-3 text-sm leading-4.5 text-gi-primary hover:bg-gi-ash ${menu.isOpen ? "border-gi-primary" : "border-gi-light-gray-dark"} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        <span
          className={`truncate ${category ? "font-bold" : "font-normal text-gi-dark-gray"}`}
        >
          {name}
        </span>
        <span
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-2.5 mask-contain ${TURN_CLASS_NAME} ${menu.isOpen ? "rotate-180" : ""} ${EDIT_ONLY_CLASS_NAME}`}
          style={getIconMaskStyle(chevronIcon)}
        />
      </button>
      {menu.isOpen && (
        <AxisCategoryMenu
          menuId={menu.menuId}
          menuRef={menu.menuRef}
          categories={categories}
          categoryId={category?.id ?? null}
          isGroupLead={Boolean(category) && value.groupLead}
          onPick={(categoryId) => {
            onChange({
              categoryId,
              groupLead: categoryId !== null && value.groupLead,
            });
            menu.close();
          }}
          onGroupLeadChange={(groupLead) =>
            onChange({ categoryId: value.categoryId, groupLead })
          }
        />
      )}
    </div>
  );
};
