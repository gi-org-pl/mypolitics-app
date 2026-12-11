import type { AxiosInstance } from "axios";

import { SURVEY_WRITE_ENDPOINTS } from "@/constants/draft-store";
import type { SurveyPayload } from "@/types/survey-publish";
import { isDeepEqual } from "@/utils/object/isDeepEqual";
import { withoutId } from "@/utils/object/withoutId";

import { remapIds } from "./remapIds";

interface CategoryWrite {
  surveyId: string;
  sent: SurveyPayload["categories"];
  next: SurveyPayload["categories"];
  ids: Record<string, string>;
  createId: () => string;
}

// Adds the draft's new categories to the copy, each with an id of its own,
// and changes the ones that changed in place: a category keeps its API id.
// The ones the draft no longer has stay until nothing uses them
// (`removeDropped`). Returns the id map with the new categories' ids.
export const writeCategories = async (
  http: AxiosInstance,
  { surveyId, sent, next, ids, createId }: CategoryWrite,
): Promise<Record<string, string>> => {
  const result = { ...ids };

  for (const category of next) {
    const before = sent.find(({ id }) => id === category.id);
    const current = result[category.id];

    if (before && current) {
      if (!isDeepEqual(before, category))
        await http.put(
          SURVEY_WRITE_ENDPOINTS.category(surveyId, current),
          withoutId(remapIds(category, result)),
        );
      continue;
    }

    result[category.id] = createId();
    await http.post(
      SURVEY_WRITE_ENDPOINTS.categories(surveyId),
      remapIds(category, result),
    );
  }

  return result;
};
