import type {
  ResolutionContext,
  ResolvedAxisGroup,
  ResultModule,
  ResultModuleGrouping,
  SurveyAxisGroup,
} from "@/types/results";
import type { SurveyAxis, SurveyCategory } from "@/types/survey";

import { getRecordAxes } from "./getRecordAxes";
import { groupAxesByCategory } from "./groupAxesByCategory";
import { toResolvedAxis } from "./toResolvedAxis";

// How each grouping lays out the axes of a record. Without grouping every
// axis is a group of its own, drawn on its own row: a group puts its axes
// behind the first one, which only reads right when the first is the main axis
// of a category.
const GROUPINGS: Record<
  ResultModuleGrouping,
  (axes: SurveyAxis[], categories: SurveyCategory[]) => SurveyAxisGroup[]
> = {
  none: (axes) => axes.map((axis) => ({ axes: [axis] })),
  category: groupAxesByCategory,
};

// The groups a record of axes is drawn in, each axis with its two poles. An
// axis that lacks a side is left out of its group, and a group left empty is
// not a group.
export const getAxisGroups = (
  record: Pick<ResultModule, "axisIds"> & { groupBy: ResultModuleGrouping },
  context: Pick<ResolutionContext, "survey" | "result" | "gender">,
): ResolvedAxisGroup[] =>
  GROUPINGS[record.groupBy](
    getRecordAxes(record, context.survey),
    context.survey.categories,
  )
    .map(({ name, axes }) => ({
      name,
      axes: axes.flatMap((axis) => toResolvedAxis(axis, context) ?? []),
    }))
    .filter(({ axes }) => axes.length > 0);
