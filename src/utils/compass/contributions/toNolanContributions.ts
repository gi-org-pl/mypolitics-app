import { CATEGORY_COLORS } from "@/constants/results";
import type {
  CompassPlanePoint,
  ContributionStep,
  ResolvedNolanContributions,
  ResolvedTopAnswers,
  ResultAnswer,
} from "@/types/results";
import type { Survey } from "@/types/survey";
import { getResultQuestions } from "@/utils/result-modules/getResultQuestions";

import { getCategoryArrows } from "./getCategoryArrows";
import { getContributionPath } from "./getContributionPath";
import { getTopAnswers } from "./getTopAnswers";
import { getZoomWindow } from "./getZoomWindow";

// How the answers of a result built its compass position, ready for the
// dialog that explains it: the arrows of the categories with their names and
// colours, the window of the zoomed map around them, the end of the path, and
// the answers that moved the taker most along each axis with the texts of
// their questions and answers. The window holds the region of the position
// too, when there is one, so the zoomed map shows it whole. A result is of
// the whole quiz, so a question
// it does not answer is a skip. Nothing for a quiz without a compass, or a
// result with no answers.
export const toNolanContributions = (
  survey: Pick<Survey, "orientations" | "categories" | "axes" | "questions">,
  answers: readonly ResultAnswer[],
  prioritizedCategoryIds: readonly string[],
  region: readonly CompassPlanePoint[] = [],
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
  const toAnswers = (axis: "horizontal" | "vertical"): ResolvedTopAnswers => {
    const top = getTopAnswers(path, axis);

    return {
      answers: top.steps.flatMap((step: ContributionStep) => {
        const question = survey.questions.find(
          ({ id }) => id === step.questionId,
        );
        const answer = question?.possibleAnswers.find(
          ({ id }) => id === step.answerId,
        );

        return question && answer
          ? [
              {
                questionNumber: step.questionNumber,
                thesis: question.text,
                answer: answer.text,
                move: axis === "horizontal" ? step.move.x : step.move.y,
              },
            ]
          : [];
      }),
      tiedCount: top.tiedCount,
    };
  };
  const shown = arrows.filter(({ kind }) => kind === "arrow");

  return {
    arrows,
    window: getZoomWindow([
      { x: 0, y: 0 },
      { x: end.x, y: end.y },
      ...shown.flatMap(({ from, to }) => [from, to]),
      ...region,
    ]),
    position: { x: end.x, y: end.y },
    horizontal: toAnswers("horizontal"),
    vertical: toAnswers("vertical"),
  };
};
