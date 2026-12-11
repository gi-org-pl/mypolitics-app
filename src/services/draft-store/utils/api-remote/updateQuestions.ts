import type { AxiosInstance } from "axios";

import { SURVEY_WRITE_ENDPOINTS } from "@/constants/draft-store";
import type { SurveyPayload } from "@/types/survey-publish";
import { isDeepEqual } from "@/utils/object/isDeepEqual";

import { remapIds } from "./remapIds";

interface QuestionUpdate {
  surveyId: string;
  sent: SurveyPayload["questions"];
  next: SurveyPayload["questions"];
  questionIds: Record<string, string>;
  ids: Record<string, string>;
  createId: () => string;
}

// Brings the copy's questions to the draft's, writing only what changed: a
// question the draft no longer has is removed, an edited one is written over
// with a new id (`PUT`, as the API demands) and keeps its place, a new one is
// added at the end. When the API's order then differs from the draft's, it
// is set (`question-order`). Returns the draft question id -> API id map
// after the writes.
export const updateQuestions = async (
  http: AxiosInstance,
  { surveyId, sent, next, questionIds, ids, createId }: QuestionUpdate,
): Promise<Record<string, string>> => {
  const kept = new Set(next.map(({ draftId }) => draftId));
  const result = { ...questionIds };

  for (const { draftId } of sent) {
    const current = result[draftId];

    if (kept.has(draftId) || !current) continue;

    await http.delete(SURVEY_WRITE_ENDPOINTS.question(surveyId, current));
    delete result[draftId];
  }

  // The order the API lists the questions in, by the draft's ids.
  const order = sent
    .map(({ draftId }) => draftId)
    .filter((draftId) => result[draftId] !== undefined);

  for (const { draftId, request } of next) {
    const current = result[draftId];
    const before = sent.find((question) => question.draftId === draftId);

    if (current && isDeepEqual(before?.request, request)) continue;

    const id = createId();
    const body = { id, ...remapIds(request, ids) };

    if (current)
      await http.put(SURVEY_WRITE_ENDPOINTS.question(surveyId, current), body);
    else {
      await http.post(SURVEY_WRITE_ENDPOINTS.questions(surveyId), body);
      order.push(draftId);
    }

    result[draftId] = id;
  }

  const draftOrder = next.map(({ draftId }) => draftId);

  if (!isDeepEqual(order, draftOrder))
    await http.put(SURVEY_WRITE_ENDPOINTS.questionOrder(surveyId), {
      questionIds: draftOrder.map((draftId) => result[draftId]),
    });

  return result;
};
