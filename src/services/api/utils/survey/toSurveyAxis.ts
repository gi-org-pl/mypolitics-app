import type { AxisResponse } from "@/services/api/schemas/survey";
import { readEditorKeys } from "@/services/api/utils/editor-keys/readEditorKeys";
import type { SurveyAxis, SurveyCategory } from "@/types/survey";

import { toKnownIds } from "./toKnownIds";

const UNKNOWN_AXIS_TYPE = "other";

// An axis. Its name and description in the quiz's language are texts of its
// `copies` list, its lead mark a key of its `config` list, and its category
// its `categoryId`, among the quiz's `categories`. A quiz published before
// the API had those has the texts in the default language only, and the
// category (by name) and the lead mark packed into the name.
export const toSurveyAxis = (
  response: AxisResponse,
  quiz: {
    orientationIds: ReadonlySet<string>;
    categories: readonly SurveyCategory[];
  },
): SurveyAxis => {
  const { name } = response;
  const packedName = typeof name === "object" ? name : undefined;
  const keys = readEditorKeys(response);
  const category = quiz.categories.find(({ id }) => id === response.categoryId);

  return {
    id: response.id,
    name:
      keys.text("name") ?? (typeof name === "string" ? name : packedName?.name),
    type: response.type ?? UNKNOWN_AXIS_TYPE,
    description: keys.text("description") ?? response.description,
    positiveOrientationIds: toKnownIds(
      response.positiveOrientations,
      quiz.orientationIds,
    ),
    negativeOrientationIds: toKnownIds(
      response.negativeOrientations,
      quiz.orientationIds,
    ),
    ...(category ? { categoryId: category.id } : {}),
    categoryName: category ? category.name : packedName?.category,
    isMain: keys.mark("groupLead") || packedName?.isMain === true,
  };
};
