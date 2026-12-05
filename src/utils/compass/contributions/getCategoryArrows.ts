import {
  CONTRIBUTION_CLEAR_MOVE_MIN,
  CONTRIBUTION_MOVE_MIN,
} from "@/constants/results";
import type {
  CategoryArrow,
  CompassAxisMove,
  ContributionStep,
} from "@/types/results";

const toAxisMove = (distance: number): CompassAxisMove | null => {
  if (Math.abs(distance) < CONTRIBUTION_MOVE_MIN) return null;

  return {
    size:
      Math.abs(distance) < CONTRIBUTION_CLEAR_MOVE_MIN ? "slightly" : "clearly",
    towards: distance < 0 ? "start" : "end",
  };
};

// What each category of questions did to the position, from the path of
// contributions (`getContributionPath`), in the order the categories first
// appear in it. A category's move is the sum of the moves of its questions,
// and the categories are chained: each starts where the one before it ended,
// the first at the centre. In a quiz whose categories come one block after
// another this is exactly the stretch of the path from the step before the
// category's first question to its last question; in a quiz that mixes them
// it still adds up, category by category, to the result.
//
// A category is an `arrow` when it moved the position by at least
// `CONTRIBUTION_MOVE_MIN`, `minor` below that, and `none` when none of its
// questions feeds the compass. Arrows are numbered from 1 in that order. A
// move along one axis is named only from `CONTRIBUTION_MOVE_MIN`, as slight
// below `CONTRIBUTION_CLEAR_MOVE_MIN` and clear from it. Questions without a
// category are left out.
export const getCategoryArrows = (
  path: readonly ContributionStep[],
): CategoryArrow[] => {
  const categoryIds = [
    ...new Set(
      path.flatMap(({ categoryId }) => (categoryId ? [categoryId] : [])),
    ),
  ];
  let arrows = 0;
  let from = { x: 0, y: 0 };

  return categoryIds.map((categoryId) => {
    const steps = path.filter((step) => step.categoryId === categoryId);
    const move = steps.reduce(
      (sum, step) => ({ x: sum.x + step.move.x, y: sum.y + step.move.y }),
      { x: 0, y: 0 },
    );
    const to = { x: from.x + move.x, y: from.y + move.y };
    const kind = !steps.some((step) => step.feedsCompass)
      ? "none"
      : Math.hypot(move.x, move.y) >= CONTRIBUTION_MOVE_MIN
        ? "arrow"
        : "minor";

    if (kind === "arrow") arrows += 1;

    const arrow: CategoryArrow = {
      categoryId,
      kind,
      number: kind === "arrow" ? arrows : null,
      from,
      to,
      firstQuestionNumber: steps[0].questionNumber,
      lastQuestionNumber: steps[steps.length - 1].questionNumber,
      horizontal: toAxisMove(move.x),
      vertical: toAxisMove(move.y),
    };

    from = to;

    return arrow;
  });
};
