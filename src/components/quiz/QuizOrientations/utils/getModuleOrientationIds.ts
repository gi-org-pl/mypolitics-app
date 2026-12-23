import type { ResultModule } from "@/types/results";
import type { Survey } from "@/types/survey";

// The orientations a result module shows: those it lists, then the two sides
// of each of its axes.
export const getModuleOrientationIds = (
  { orientationIds, axisIds }: Pick<ResultModule, "orientationIds" | "axisIds">,
  axes: Survey["axes"],
): string[] => [
  ...orientationIds,
  ...axisIds.flatMap((axisId) => {
    const axis = axes.find(({ id }) => id === axisId);

    return axis
      ? [...axis.negativeOrientationIds, ...axis.positiveOrientationIds]
      : [];
  }),
];
