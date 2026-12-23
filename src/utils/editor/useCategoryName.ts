import { useLingui } from "@lingui/react/macro";

import type { CategoryOption } from "@/types/editor";
import { isBlank } from "@/utils/text/isBlank";

// How a pill or a menu names a category: also one just added, which has no
// name yet, and the lack of one.
export const useCategoryName = () => {
  const { t } = useLingui();

  return (category: Pick<CategoryOption, "name"> | undefined): string => {
    if (!category) return t`Bez kategorii`;

    return isBlank(category.name) ? t`Kategoria bez nazwy` : category.name;
  };
};
