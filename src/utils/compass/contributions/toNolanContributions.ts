import { CATEGORY_COLORS } from "@/constants/results";
import type { ResolvedNolanContributions, ResultAnswer } from "@/types/results";
import type { Survey } from "@/types/survey";
import { getResultQuestions } from "@/utils/result-modules/getResultQuestions";

import { getCategoryArrows } from "./getCategoryArrows";
import { getContributionPath } from "./getContributionPath";
import { getZoomWindow } from "./getZoomWindow";

// How the answers of a result built its compass position, ready for the
// dialog that explains it: the arrows of the categories with their names and
// colours, the window of the zoomed map around them, and the end of the
// path. A result is of the whole quiz, so a question it does not answer is a
// skip. Nothing for a quiz without a compass, or a result with no answers.
export const toNolanContributions = (
  survey: Pick<Survey, "orientations" | "categories" | "axes" | "questions">,
  answers: readonly ResultAnswer[],
  prioritizedCategoryIds: readonly string[],
): ResolvedNolanContributions | undefined => {
  if (answers.length === 0) return undefined;

  const path = getContributionPath(
    survey,
    getResultQuestions(survey, [...answers]),
    prioritizedCategoryIds,
  );
  const end = path?.at(-1);

  if (!path || !end) return undefined;

  // A question of a category the quiz does not list, or lists with no name,
  // counts as one with no category: it moves the result, but draws no arrow
  // of its own. A category's colour is by its place in the quiz.
  const categories = new Map<string, { name: string; index: number }>(
    survey.categories.flatMap(({ id, name }, index) =>
      name ? [[id, { name, index }] as const] : [],
    ),
  );
  const arrows = getCategoryArrows(
    path.filter(
      ({ categoryId }) =>
        categoryId === undefined || categories.has(categoryId),
    ),
  ).flatMap((arrow) => {
    const category = categories.get(arrow.categoryId);

    return category
      ? [
          {
            ...arrow,
            categoryName: category.name,
            color: CATEGORY_COLORS[category.index % CATEGORY_COLORS.length],
          },
        ]
      : [];
  });
  const position = { x: end.x, y: end.y };

  return {
    arrows,
    window: getZoomWindow([
      { x: 0, y: 0 },
      ...arrows.map(({ to }) => to),
      position,
    ]),
    position,
  };
};
