import { useLingui } from "@lingui/react/macro";

import type { CompassAxisMove, ResolvedCategoryArrow } from "@/types/results";

type Axis = "horizontal" | "vertical";

// How an arrow moved the taker, in words: each named axis move as its size
// and its direction ("lekko w prawo i wyraźnie w dół"). An arrow whose move
// along each axis is too small to name on its own names its larger move as
// slight. The sentences of the dialog and the description of its map say
// the same, so they share this.
export const useArrowMoves = (): ((arrow: ResolvedCategoryArrow) => string) => {
  const { t } = useLingui();

  const toWords = (move: CompassAxisMove, axis: Axis): string => {
    const size = move.size === "clearly" ? t`wyraźnie` : t`lekko`;
    const direction =
      axis === "horizontal"
        ? move.towards === "start"
          ? t`w lewo`
          : t`w prawo`
        : move.towards === "start"
          ? t`w dół`
          : t`w górę`;

    return `${size} ${direction}`;
  };

  return (arrow) => {
    const parts = [
      arrow.horizontal && toWords(arrow.horizontal, "horizontal"),
      arrow.vertical && toWords(arrow.vertical, "vertical"),
    ].filter((part): part is string => Boolean(part));

    if (parts.length > 0) return parts.join(t` i `);

    const dx = arrow.to.x - arrow.from.x;
    const dy = arrow.to.y - arrow.from.y;

    return Math.abs(dx) >= Math.abs(dy)
      ? toWords(
          { size: "slightly", towards: dx < 0 ? "start" : "end" },
          "horizontal",
        )
      : toWords(
          { size: "slightly", towards: dy < 0 ? "start" : "end" },
          "vertical",
        );
  };
};
