import { RESULT_MODULE_REQUIREMENTS } from "@/constants/quiz-draft";
import type {
  AxisDraft,
  QuizDraftIssue,
  ResultModuleDraft,
} from "@/types/quiz-draft";

// A result module that does not point at what its type needs - its
// orientations or its axes (for a compass: one horizontal and one vertical
// compass axis), also after one of them was deleted. A header
// without orientations has an issue of its own.
export const findModuleIssues = (
  module: ResultModuleDraft,
  axes: readonly AxisDraft[],
): QuizDraftIssue[] => {
  const needs = Object.hasOwn(RESULT_MODULE_REQUIREMENTS, module.type)
    ? RESULT_MODULE_REQUIREMENTS[module.type]
    : undefined;
  const kinds = new Set(
    axes
      .filter(({ id }) => module.axisIds.includes(id))
      .map(({ kind }) => kind),
  );

  if (
    !needs ||
    (module.orientationIds.length >= needs.orientations &&
      module.axisIds.length >= needs.axes &&
      (needs.axisKinds ?? []).every((kind) => kinds.has(kind)))
  ) {
    return [];
  }

  return [
    {
      code:
        module.type === "header" ? "header.orientations" : "module.references",
      tab: "results",
      entityId: module.id,
      blocking: true,
    },
  ];
};
