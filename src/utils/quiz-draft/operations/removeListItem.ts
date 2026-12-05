import type { DraftList, QuizDraft } from "@/types/quiz-draft";
import { withoutValue } from "@/utils/array/withoutValue";
import { withPositions } from "@/utils/array/withPositions";

import { uncategorise } from "./uncategorise";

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
          linkedOrientationIds: withoutValue(
            orientation.linkedOrientationIds,
            id,
          ),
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
            start: withoutValue(axis.sides.start, id),
            end: withoutValue(axis.sides.end, id),
          },
        })),
        resultModules: next.resultModules.map((module) => ({
          ...module,
          orientationIds: withoutValue(module.orientationIds, id),
        })),
      };
    }
    case "axes": {
      return {
        ...next,
        resultModules: next.resultModules.map((module) => ({
          ...module,
          axisIds: withoutValue(module.axisIds, id),
        })),
      };
    }
    case "categories": {
      return {
        ...next,
        questions: next.questions.map((question) => uncategorise(question, id)),
        axes: next.axes.map((axis) => uncategorise(axis, id)),
      };
    }
    default: {
      return next;
    }
  }
};
