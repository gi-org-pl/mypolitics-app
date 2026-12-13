import type { AxiosInstance } from "axios";

import { SURVEY_WRITE_ENDPOINTS } from "@/constants/draft-store";
import { createdEntitySchema } from "@/services/draft-store/schemas/createdEntity";
import type { PublicationLink, SurveyPayload } from "@/types/survey-publish";

import { assertSenderDraft, type Sender } from "./assertSenderDraft";
import { remapIds } from "./remapIds";

interface WriteOptions {
  createId: () => string;
  previous?: PublicationLink; // the copy this one replaces, kept as orphaned
  onProgress: (link: PublicationLink) => void; // what exists so far
  sender: Sender; // an admin session's survey is made without an owner
}

// Makes a new survey on the API from the payload, in the API's order of
// writes: the survey with its categories, orientations and questions, then
// its axes, then its result sections. Every part gets an id of its own. The
// survey is checked to be the person's draft before anything else is
// written - the creator's own draft, or an admin session's draft with no
// owner. Rejects with the failing request's error; `onProgress` has been
// told of the survey by then.
export const writeSurveyCopy = async (
  http: AxiosInstance,
  draftId: string,
  payload: SurveyPayload,
  { createId, previous, onProgress, sender }: WriteOptions,
): Promise<PublicationLink> => {
  const ids = Object.fromEntries(
    [...payload.categories, ...payload.orientations, ...payload.axes].map(
      ({ id }) => [id, createId()],
    ),
  );
  const questionIds = Object.fromEntries(
    payload.questions.map(({ draftId: questionId }) => [
      questionId,
      createId(),
    ]),
  );

  const { data } = await http.post<unknown>(SURVEY_WRITE_ENDPOINTS.surveys, {
    ...payload.fields,
    categories: remapIds(payload.categories, ids),
    orientations: remapIds(payload.orientations, ids),
    questions: payload.questions.map(({ draftId: questionId, request }) => ({
      id: questionIds[questionId],
      ...remapIds(request, ids),
    })),
  });
  const surveyId = createdEntitySchema.parse(data).id;
  const link: PublicationLink = {
    draftId,
    surveyId,
    status: "draft",
    isPublic: false,
    sent: null,
    ids,
    questionIds,
    sectionIds: {},
    orphanedSurveyIds: previous
      ? [...previous.orphanedSurveyIds, previous.surveyId]
      : [],
  };

  onProgress(link);
  await assertSenderDraft(
    http,
    surveyId,
    payload.fields.defaultLanguage,
    sender,
  );

  for (const axis of payload.axes)
    await http.post(SURVEY_WRITE_ENDPOINTS.axes(surveyId), remapIds(axis, ids));

  const sectionIds: Record<string, string> = {};

  for (const { moduleId, request } of payload.sections) {
    const section = await http.post<unknown>(
      SURVEY_WRITE_ENDPOINTS.sections(surveyId),
      remapIds(request, ids),
    );

    sectionIds[moduleId] = createdEntitySchema.parse(section.data).id;
  }

  return { ...link, sectionIds, sent: payload };
};
