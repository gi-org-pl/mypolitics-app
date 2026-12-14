import type { CategoryResponse } from "@/services/api/schemas/survey";
import { readEditorKeys } from "@/services/api/utils/editor-keys/readEditorKeys";
import type { SurveyCategory } from "@/types/survey";

// A category; its hidden mark is a key of its `config` list, or packed into
// the name of a quiz published before the API had the list.
export const toSurveyCategory = (
  response: CategoryResponse,
): SurveyCategory => {
  const { name } = response;
  const packedName = typeof name === "object" ? name : undefined;
  const keys = readEditorKeys(response);

  return {
    id: response.id,
    name: typeof name === "string" ? name : packedName?.name,
    weight: response.weight ?? 0,
    isHidden: keys.mark("hidden") || packedName?.isHidden === true,
  };
};
