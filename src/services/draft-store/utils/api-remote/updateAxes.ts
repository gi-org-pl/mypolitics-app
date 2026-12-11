import type { AxiosInstance } from "axios";

import { SURVEY_WRITE_ENDPOINTS } from "@/constants/draft-store";
import type { SurveyPayload } from "@/types/survey-publish";
import { isDeepEqual } from "@/utils/object/isDeepEqual";

import { remapIds } from "./remapIds";

interface AxisUpdate {
  surveyId: string;
  sent: SurveyPayload["axes"];
  next: SurveyPayload["axes"];
  ids: Record<string, string>;
  createId: () => string;
}

// Brings the copy's axes to the draft's. The API cannot change an axis, so
// one the draft no longer has or changed is removed, and a changed or a new
// one is added at the end with a new id. When the API's order then differs
// from the draft's, it is set (`axis-order`). Removing an axis also takes it
// out of the result sections: `isChanged` tells the caller to write the
// sections again. Returns the id map with the new axes' ids.
export const updateAxes = async (
  http: AxiosInstance,
  { surveyId, sent, next, ids, createId }: AxisUpdate,
): Promise<{ ids: Record<string, string>; isChanged: boolean }> => {
  const result = { ...ids };
  // The order the API lists the axes in, by the draft's ids.
  const order: string[] = [];
  let isChanged = false;

  for (const axis of sent) {
    const current = result[axis.id];
    const after = next.find(({ id }) => id === axis.id);

    if (current && isDeepEqual(after, axis)) {
      order.push(axis.id);
      continue;
    }

    if (current) {
      await http.delete(SURVEY_WRITE_ENDPOINTS.axis(surveyId, current));
      isChanged = true;
    }
    delete result[axis.id];
  }

  for (const axis of next) {
    if (order.includes(axis.id)) continue;

    result[axis.id] = createId();
    await http.post(
      SURVEY_WRITE_ENDPOINTS.axes(surveyId),
      remapIds(axis, result),
    );
    order.push(axis.id);
  }

  const draftOrder = next.map(({ id }) => id);

  if (!isDeepEqual(order, draftOrder))
    await http.put(SURVEY_WRITE_ENDPOINTS.axisOrder(surveyId), {
      axisIds: draftOrder.map((id) => result[id]),
    });

  return { ids: result, isChanged };
};
