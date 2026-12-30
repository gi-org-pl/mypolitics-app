import type { ResolvedCategoryArrow } from "@/types/results";

const getLength = ({ from, to }: ResolvedCategoryArrow) =>
  Math.hypot(to.x - from.x, to.y - from.y);

// The category that moved the point furthest, the first of equal ones.
// Nothing where no category has an arrow of its own.
export const getStrongestArrow = (
  arrows: readonly ResolvedCategoryArrow[],
): ResolvedCategoryArrow | undefined =>
  arrows
    .filter(({ kind }) => kind === "arrow")
    .reduce<ResolvedCategoryArrow | undefined>(
      (longest, arrow) =>
        longest && getLength(longest) >= getLength(arrow) ? longest : arrow,
      undefined,
    );
