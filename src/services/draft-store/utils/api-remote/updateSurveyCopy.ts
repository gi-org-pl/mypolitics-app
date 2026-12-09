import type { AxiosInstance } from "axios";

import { SURVEY_WRITE_ENDPOINTS } from "@/constants/draft-store";
import type { PublicationLink, SurveyPayload } from "@/types/survey-publish";
import { isDeepEqual } from "@/utils/object/isDeepEqual";

import { toEditableFields } from "./toEditableFields";
import { updateAxes } from "./updateAxes";
import { updateQuestions } from "./updateQuestions";
import { updateSections } from "./updateSections";

// Brings a copy that is a draft on the API to the payload, writing only what
// changed since it was sent: the survey's fields, the questions, the axes,
// the result sections. The caller has checked that the copy can take the
// change (`needsNewSurvey`). Rejects with the failing request's error.
export const updateSurveyCopy = async (
  http: AxiosInstance,
  link: PublicationLink & { sent: SurveyPayload },
  payload: SurveyPayload,
  createId: () => string,
): Promise<PublicationLink> => {
  const { surveyId, sent } = link;

  if (!isDeepEqual(sent.fields, payload.fields))
    await http.patch(
      SURVEY_WRITE_ENDPOINTS.survey(surveyId),
      toEditableFields(payload.fields),
    );

  const questionIds = await updateQuestions(http, {
    surveyId,
    sent: sent.questions,
    next: payload.questions,
    questionIds: link.questionIds,
    ids: link.ids,
    createId,
  });
  const axes = await updateAxes(http, {
    surveyId,
    sent: sent.axes,
    next: payload.axes,
    ids: link.ids,
    createId,
  });
  const sectionIds = await updateSections(http, {
    surveyId,
    sent: sent.sections,
    next: payload.sections,
    sectionIds: link.sectionIds,
    ids: axes.ids,
    isEverySectionStale: axes.isChanged,
  });

  return { ...link, ids: axes.ids, questionIds, sectionIds, sent: payload };
};
