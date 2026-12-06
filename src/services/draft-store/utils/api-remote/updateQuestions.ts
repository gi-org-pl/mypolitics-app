import type { AxiosInstance } from "axios";

import { SURVEY_WRITE_ENDPOINTS } from "@/constants/draft-store";
import type { SurveyPayload } from "@/types/survey-publish";

import { findFirstChange } from "./findFirstChange";
import { remapIds } from "./remapIds";

interface QuestionUpdate {
  surveyId: string;
  sent: SurveyPayload["questions"];
  next: SurveyPayload["questions"];
  questionIds: Record<string, string>;
  ids: Record<string, string>;
  createId: () => string;
}

// Brings the copy's questions to the draft's. The API has no positions and
// lists questions in the order they were written, and an edit writes a new
// question with a new id at the end. So from the first change on, every
// question is written again in the draft's order: an edit of one it has
// (`PUT`, new id), a new one (`POST`); one the draft no longer has is
// removed. Returns the draft question id -> API id map after the writes.
export const updateQuestions = async (
  http: AxiosInstance,
  { surveyId, sent, next, questionIds, ids, createId }: QuestionUpdate,
): Promise<Record<string, string>> => {
  const from = findFirstChange(sent, next);
  const nextIds = new Set(next.map(({ draftId }) => draftId));
  const result = { ...questionIds };

  for (const { draftId } of sent.slice(from)) {
    const current = result[draftId];

    if (nextIds.has(draftId) || !current) continue;

    await http.delete(SURVEY_WRITE_ENDPOINTS.question(surveyId, current));
    delete result[draftId];
  }

  for (const { draftId, request } of next.slice(from)) {
    const id = createId();
    const body = { id, ...remapIds(request, ids) };
    const current = result[draftId];

    if (current)
      await http.put(SURVEY_WRITE_ENDPOINTS.question(surveyId, current), body);
    else await http.post(SURVEY_WRITE_ENDPOINTS.questions(surveyId), body);

    result[draftId] = id;
  }

  return result;
};
