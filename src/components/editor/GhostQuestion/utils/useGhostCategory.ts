import { useState } from "react";

import type { CategoryOption } from "@/types/editor";

interface CategoryPick {
  filterCategoryId: string | null; // the filter it was made under
  categoryId: string | null;
}

// The category the outline question gives the question typed into it: the
// one picked on its pill, else the one the list is filtered by, else none.
// A pick lasts until the question is created or the filter changes, and is
// dropped when its category is deleted.
export const useGhostCategory = (
  categories: readonly CategoryOption[],
  filterCategoryId: string | null,
) => {
  const [pick, setPick] = useState<CategoryPick | null>(null);
  const exists = (categoryId: string | null) =>
    categoryId === null || categories.some(({ id }) => id === categoryId);
  const isPickValid =
    pick !== null &&
    pick.filterCategoryId === filterCategoryId &&
    exists(pick.categoryId);

  return {
    categoryId: isPickValid
      ? pick.categoryId
      : exists(filterCategoryId)
        ? filterCategoryId
        : null,
    pick: (categoryId: string | null) =>
      setPick({ filterCategoryId, categoryId }),
    reset: () => setPick(null),
  };
};
