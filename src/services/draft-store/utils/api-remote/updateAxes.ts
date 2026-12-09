import type { AxiosInstance } from "axios";

import { SURVEY_WRITE_ENDPOINTS } from "@/constants/draft-store";
import type { SurveyPayload } from "@/types/survey-publish";

import { findFirstChange } from "./findFirstChange";
import { remapIds } from "./remapIds";

interface AxisUpdate {
  surveyId: string;
  sent: SurveyPayload["axes"];
  next: SurveyPayload["axes"];
  ids: Record<string, string>;
  createId: () => string;
}

// Brings the copy's axes to the draft's. The API cannot change an axis or
// its place, so from the first change on the axes are removed and written
// again in the draft's order, each with a new id. Removing an axis also
// takes it out of the result sections: `isChanged` tells the caller to write
// the sections again. Returns the id map with the new axes' ids.
export const updateAxes = async (
  http: AxiosInstance,
  { surveyId, sent, next, ids, createId }: AxisUpdate,
): Promise<{ ids: Record<string, string>; isChanged: boolean }> => {
  const from = findFirstChange(sent, next);
  const result = { ...ids };

  for (const { id } of sent.slice(from)) {
    const current = result[id];

    if (current)
      await http.delete(SURVEY_WRITE_ENDPOINTS.axis(surveyId, current));
    delete result[id];
  }

  for (const axis of next.slice(from)) {
    result[axis.id] = createId();
    await http.post(
      SURVEY_WRITE_ENDPOINTS.axes(surveyId),
      remapIds(axis, result),
    );
  }

  return {
    ids: result,
    isChanged: from < Math.max(sent.length, next.length),
  };
};
