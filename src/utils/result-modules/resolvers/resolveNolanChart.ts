import { COLOR_KEY_PREFIX, LABEL_KEY_PREFIX } from "@/constants/results";
import type { ModuleResolver } from "@/types/results";
import { toNolanContributions } from "@/utils/compass/contributions/toNolanContributions";
import { getRecordAxes } from "@/utils/result-modules/axes/getRecordAxes";
import { toCompassAxis } from "@/utils/result-modules/compass/toCompassAxis";
import { toNolanRegion } from "@/utils/result-modules/compass/toNolanRegion";
import { getModuleValues } from "@/utils/result-modules/values/getModuleValues";
import { getValuesByPrefix } from "@/utils/result-modules/values/getValuesByPrefix";
import { getCompassAxes } from "@/utils/running-state/compass/getCompassAxes";

// A Nolan chart is about the two compass axes of its record: the one of type
// `compass_x_axis` is the horizontal one, the one of type `compass_y_axis`
// the vertical one. They are looked for among the axes the record lists, not
// among every axis of the quiz, and any other axis it lists is not used. It
// is not drawn when it does not find both, or when one of them lacks a side.
// The map is given the labels and the colours its record sets, each by the
// name behind the prefix of its key, and - when the result has answers - how
// those answers built the position (`toNolanContributions`), weighed by the
// categories the taker prioritised, for the dialog that explains it, and
// the uncertainty region of the position (`toNolanRegion`), which the map
// draws in place of its halo. Both are computed here, once per result.
export const resolveNolanChart: ModuleResolver<"nolan_chart"> = (
  record,
  context,
) => {
  const { survey, result } = context;
  const recordAxes = getRecordAxes(record, survey);
  const axes = getCompassAxes({
    orientations: survey.orientations,
    axes: recordAxes,
  });
  const horizontal = axes && toCompassAxis(axes.horizontal, context);
  const vertical = axes && toCompassAxis(axes.vertical, context);
  const values = getModuleValues(record);
  const compassSurvey = { ...survey, axes: recordAxes };
  const region =
    horizontal && vertical ? toNolanRegion(compassSurvey, result) : null;
  const contributions =
    horizontal && vertical
      ? toNolanContributions(
          compassSurvey,
          result.answers,
          result.prioritizedCategoryIds ?? [],
          region ?? [],
        )
      : undefined;

  return horizontal && vertical
    ? {
        type: "nolan_chart",
        horizontal,
        vertical,
        labels: getValuesByPrefix(values, LABEL_KEY_PREFIX),
        colors: getValuesByPrefix(values, COLOR_KEY_PREFIX),
        axisScale: values.axisScale,
        ...(contributions ? { contributions } : {}),
        ...(region ? { region } : {}),
      }
    : undefined;
};
