import { useLingui } from "@lingui/react/macro";
import { useEffect } from "react";

import { CategoryChoice } from "@/components/editor/CategoryChoice/CategoryChoice";
import { POP_IN_CLASS_NAME } from "@/constants/motion";
import type { GhostQuestionCategoryMenuProps } from "./GhostQuestionCategoryMenu.types";

// The menu under the outline question's category pill: one choice per
// category, then "no category". The pill sits at the end of the card's top
// row, so the menu hangs from the pill's right edge, pops in from that
// corner, and puts the focus on the current choice when it opens.
export const GhostQuestionCategoryMenu = ({
  menuId,
  menuRef,
  categories,
  categoryId,
  onPick,
}: GhostQuestionCategoryMenuProps) => {
  const { t } = useLingui();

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
      aria-label={t`Kategoria nowego pytania`}
      className={`absolute top-full right-0 z-20 mt-1.5 flex w-70 max-w-[calc(100vw-2rem)] origin-top-right flex-col gap-1 rounded-2xl border border-gi-light-gray-dark bg-white p-2 shadow-lg ${POP_IN_CLASS_NAME}`}
    >
      {categories.map((category) => (
        <CategoryChoice
          key={category.id}
          name={category.name}
          isChecked={category.id === categoryId}
          onPick={() => onPick(category.id)}
        />
      ))}
      <CategoryChoice
        name={t`Bez kategorii`}
        isChecked={categoryId === null}
        onPick={() => onPick(null)}
      />
    </div>
  );
};
