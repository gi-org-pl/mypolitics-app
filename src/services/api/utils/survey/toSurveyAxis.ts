import type { AxisResponse } from "@/services/api/schemas/survey";
import type { SurveyAxis } from "@/types/survey";

import { toKnownIds } from "./toKnownIds";

const UNKNOWN_AXIS_TYPE = "other";

// An axis of a quiz. A quiz published before names the axis's category by
// its name and the lead mark packed into the axis name; the API's
// `categoryId` and `isMain` come first.
export const toSurveyAxis = (
  response: AxisResponse,
  quiz: {
    orientationIds: ReadonlySet<string>;
    categoryIds: ReadonlySet<string>;
  },
): SurveyAxis => {
  const { name, description, categoryId } = response;
  const packedName = typeof name === "object" ? name : undefined;

  return {
    id: response.id,
    name: typeof name === "string" ? name : packedName?.name,
    type: response.type ?? UNKNOWN_AXIS_TYPE,
    description: typeof description === "string" ? description : undefined,
    positiveOrientationIds: toKnownIds(
      response.positiveOrientations,
      quiz.orientationIds,
    ),
    negativeOrientationIds: toKnownIds(
      response.negativeOrientations,
      quiz.orientationIds,
    ),
    categoryId:
      categoryId !== undefined && quiz.categoryIds.has(categoryId)
        ? categoryId
        : undefined,
    categoryName: packedName?.category,
    isMain: response.isMain === true || packedName?.isMain === true,
  };
};
