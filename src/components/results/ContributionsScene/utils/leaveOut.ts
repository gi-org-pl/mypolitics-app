import type {
  CompassPlanePoint,
  ResolvedCategoryArrow,
  ResolvedNolanContributions,
} from "@/types/results";

const move = (
  point: CompassPlanePoint,
  by: CompassPlanePoint,
): CompassPlanePoint => ({ x: point.x + by.x, y: point.y + by.y });

// The way to the result without some of its categories. The result is the sum
// of what every category moved, so everything after a category that is left
// out moves back by its move: the arrows still go head to tail and the last
// point is where the result would be, had those questions been skipped. A
// category left out keeps its arrow, for the map to take away from there.
export const leaveOut = (
  { arrows, position }: Pick<ResolvedNolanContributions, "arrows" | "position">,
  leftOutIds: readonly string[],
): { arrows: ResolvedCategoryArrow[]; position: CompassPlanePoint } => {
  let shift: CompassPlanePoint = { x: 0, y: 0 };

  const moved = arrows.map((arrow) => {
    const result = {
      ...arrow,
      from: move(arrow.from, shift),
      to: move(arrow.to, shift),
    };

    if (leftOutIds.includes(arrow.categoryId)) {
      shift = move(shift, {
        x: arrow.from.x - arrow.to.x,
        y: arrow.from.y - arrow.to.y,
      });
    }

    return result;
  });

  return { arrows: moved, position: move(position, shift) };
};
