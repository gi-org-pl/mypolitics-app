import { useLingui } from "@lingui/react/macro";

import type { ResolvedCategoryArrow } from "@/types/results";

import { useArrowMoves } from "./useArrowMoves";

// What the zoomed map shows, for those who cannot see it: per arrow its
// number, its category and how it moved the taker; when no arrow is drawn,
// that the answers hardly moved the position.
export const useContributionsDescription = (
  arrows: readonly ResolvedCategoryArrow[],
): string => {
  const { t } = useLingui();
  const toMoves = useArrowMoves();
  const lines = arrows
    .filter(({ kind }) => kind === "arrow")
    .map(
      (arrow) => t`${arrow.number}. ${arrow.categoryName}: ${toMoves(arrow)}.`,
    );

  return lines.length > 0
    ? lines.join(" ")
    : t`Odpowiedzi prawie nie przesunęły pozycji.`;
};
