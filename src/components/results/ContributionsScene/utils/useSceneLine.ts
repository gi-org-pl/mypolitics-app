import { useLingui } from "@lingui/react/macro";

import type { ResolvedCategoryArrow } from "@/types/results";

// What the way on the map says: that the result is its sum, or whose result
// the point shows now.
export const useSceneLine = (
  arrows: readonly ResolvedCategoryArrow[],
  leftOutIds: readonly string[],
): string => {
  const { t } = useLingui();

  if (!arrows.some(({ kind }) => kind === "arrow"))
    return t`Odpowiedzi prawie nie przesunęły pozycji.`;
  if (leftOutIds.length === 0) return t`Suma tych przesunięć to Twoje miejsce.`;
  if (leftOutIds.length > 1) return t`Tu byłby wynik bez tych kategorii.`;

  const name =
    arrows.find(({ categoryId }) => categoryId === leftOutIds[0])
      ?.categoryName ?? "";

  return t`Tu byłby wynik bez kategorii „${name}”.`;
};
