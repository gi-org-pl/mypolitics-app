import type { AxiosInstance } from "axios";

import { SURVEY_WRITE_ENDPOINTS } from "@/constants/draft-store";
import type { PublicationLink, SurveyPayload } from "@/types/survey-publish";
import { isDeepEqual } from "@/utils/object/isDeepEqual";

import { removeDropped } from "./removeDropped";
import { toEditableFields } from "./toEditableFields";
import { updateAxes } from "./updateAxes";
import { updateQuestions } from "./updateQuestions";
import { updateSections } from "./updateSections";
import { writeCategories } from "./writeCategories";
import { writeOrientations } from "./writeOrientations";

// Brings a copy that is a draft on the API to the payload, writing only what
// changed since it was sent: the survey's fields, the categories and
// orientations, the questions, the axes, the result sections. What the
// draft no longer has goes last, once nothing that stays uses it: the
// orientations, then the categories. The caller has checked that the copy
// can take the change (`needsNewSurvey`). Rejects with the failing request's
// error. The logo and the banner are written only when `withImages` is set
// (an admin's send).
export const updateSurveyCopy = async (
  http: AxiosInstance,
  link: PublicationLink & { sent: SurveyPayload },
  payload: SurveyPayload,
  createId: () => string,
  withImages = true,
): Promise<PublicationLink> => {
  const { surveyId, sent } = link;

  if (!isDeepEqual(sent.fields, payload.fields))
    await http.patch(
      SURVEY_WRITE_ENDPOINTS.survey(surveyId),
      toEditableFields(payload.fields, withImages),
    );

  const categoryIds = await writeCategories(http, {
    surveyId,
    sent: sent.categories,
    next: payload.categories,
    ids: link.ids,
    createId,
  });
  const orientationIds = await writeOrientations(http, {
    surveyId,
    sent: sent.orientations,
    next: payload.orientations,
    ids: categoryIds,
    createId,
  });
  const questionIds = await updateQuestions(http, {
    surveyId,
    sent: sent.questions,
    next: payload.questions,
    questionIds: link.questionIds,
    ids: orientationIds,
    createId,
  });
  const axes = await updateAxes(http, {
    surveyId,
    sent: sent.axes,
    next: payload.axes,
    ids: orientationIds,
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
  const withoutOrientations = await removeDropped(http, {
    sent: sent.orientations,
    next: payload.orientations,
    ids: axes.ids,
    endpoint: (id) => SURVEY_WRITE_ENDPOINTS.orientation(surveyId, id),
  });
  const ids = await removeDropped(http, {
    sent: sent.categories,
    next: payload.categories,
    ids: withoutOrientations,
    endpoint: (id) => SURVEY_WRITE_ENDPOINTS.category(surveyId, id),
  });

  return { ...link, ids, questionIds, sectionIds, sent: payload };
};
