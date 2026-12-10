import type { AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import { surveyTagsSchema } from "@/services/admin/schemas/surveyTags";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type { SurveyTagsOutcome } from "@/types/admin";

// Replaces the tags of a quiz with the given list (PUT /v1/survey/:id/tags,
// ADMIN or REVIEWER); an empty list takes every tag off. The API trims them,
// lower-cases them and answers with what it keeps; an answer without them
// keeps the tags sent. An answer the app cannot read is a failure.
export const setSurveyTags = async (
  http: AxiosInstance,
  surveyId: string,
  tags: readonly string[],
): Promise<SurveyTagsOutcome> => {
  let data: unknown;

  try {
    ({ data } = await http.put<unknown>(ADMIN_ENDPOINTS.surveyTags(surveyId), {
      tags,
    }));
  } catch (error) {
    return toAdminFailure(error);
  }

  const parsed = surveyTagsSchema.safeParse(data || {});

  return parsed.success
    ? { kind: "saved", tags: parsed.data.tags ?? [...tags] }
    : { kind: "failed" };
};
