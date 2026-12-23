import { useLingui } from "@lingui/react/macro";
import { useEffect } from "react";
import { CategoryChoice } from "@/components/editor/CategoryChoice/CategoryChoice";
import { POP_IN_CLASS_NAME } from "@/constants/motion";
import { useCategoryName } from "@/utils/editor/useCategoryName";
import type { AxisCategoryMenuProps } from "./AxisCategoryMenu.types";
import { GroupLeadChoice } from "./GroupLeadChoice/GroupLeadChoice";

// The menu under the category pill: one choice per category, then "no
// category", a line, and the group lead switch. It hangs from the pill's
// left edge over the page, pops in from that corner, and puts the focus on
// the current choice when it opens.
export const AxisCategoryMenu = ({
  menuId,
  menuRef,
  categories,
  categoryId,
  isGroupLead,
  onPick,
  onGroupLeadChange,
}: AxisCategoryMenuProps) => {
  const { t } = useLingui();
  const toName = useCategoryName();

  useEffect(() => {
    menuRef.current
      ?.querySelector<HTMLButtonElement>('[aria-checked="true"]')
      ?.focus();
  }, [menuRef]);

  return (
    <div
      ref={menuRef}
      id={menuId}
      role="menu"
      aria-label={t`Kategoria osi`}
      className={`absolute top-full left-0 z-20 mt-1.5 flex w-70 max-w-[calc(100vw-2rem)] origin-top-left flex-col gap-1 rounded-2xl border border-gi-light-gray-dark bg-white p-2 shadow-lg ${POP_IN_CLASS_NAME}`}
    >
      {categories.map((category) => (
        <CategoryChoice
          key={category.id}
          name={toName(category)}
          isChecked={category.id === categoryId}
          onPick={() => onPick(category.id)}
        />
      ))}
      <CategoryChoice
        name={toName(undefined)}
        isChecked={categoryId === null}
        onPick={() => onPick(null)}
      />
      <div role="separator" className="h-px shrink-0 bg-gi-light-gray-dark" />
      <GroupLeadChoice
        isChecked={isGroupLead}
        isDisabled={categoryId === null}
        onChange={onGroupLeadChange}
      />
    </div>
  );
};
