import type { DraftList, QuizDraft } from "@/types/quiz-draft";

import { withPositions } from "./withPositions";

const without = (ids: readonly string[], id: string): string[] =>
  ids.filter((each) => each !== id);

// Removes an item of a list and every reference to it, in one step:
// - an orientation leaves every answer's effects, axis side, module and link;
// - an axis leaves every module;
// - a category leaves its questions and axes, which become uncategorised.
// The positions of what is left run from 0 again.
export const removeListItem = (
  draft: QuizDraft,
  list: DraftList,
  id: string,
): QuizDraft => {
  const next = {
    ...draft,
    [list]: withPositions(
      (draft[list] as { id: string; position: number }[]).filter(
        (item) => item.id !== id,
      ),
    ),
  } as QuizDraft;

  switch (list) {
    case "orientations": {
      return {
        ...next,
        orientations: next.orientations.map((orientation) => ({
          ...orientation,
          linkedOrientationIds: without(orientation.linkedOrientationIds, id),
        })),
        questions: next.questions.map((question) => ({
          ...question,
          answers: question.answers.map((answer) => ({
            ...answer,
            effects: answer.effects.filter(
              ({ orientationId }) => orientationId !== id,
            ),
          })),
        })),
        axes: next.axes.map((axis) => ({
          ...axis,
          sides: {
            start: without(axis.sides.start, id),
            end: without(axis.sides.end, id),
          },
        })),
        resultModules: next.resultModules.map((module) => ({
          ...module,
          orientationIds: without(module.orientationIds, id),
        })),
      };
    }
    case "axes": {
      return {
        ...next,
        resultModules: next.resultModules.map((module) => ({
          ...module,
          axisIds: without(module.axisIds, id),
        })),
      };
    }
    case "categories": {
      const uncategorise = <Item extends { categoryId: string | null }>(
        item: Item,
      ): Item =>
        item.categoryId === id ? { ...item, categoryId: null } : item;

      return {
        ...next,
        questions: next.questions.map(uncategorise),
        axes: next.axes.map(uncategorise),
      };
    }
    default: {
      return next;
    }
  }
};
