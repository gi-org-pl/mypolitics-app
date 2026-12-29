import type { AxiosInstance } from "axios";

import { EDITABLE_PUBLICATION_STATUSES } from "@/constants/draft-store";
import type { getSurvey } from "@/services/api/client/getSurvey";
import { isNotFound } from "@/services/api/utils/error/isNotFound";
import { toApiFailure } from "@/services/api/utils/error/toApiFailure";
import { readCopyState } from "@/services/draft-store/utils/account-sync/readCopyState";
import { readSurveyFromApi } from "@/services/draft-store/utils/api-import/readSurveyFromApi";
import { toLinkedPublication } from "@/services/draft-store/utils/publication/toLinkedPublication";
import type {
  PublicationLink,
  RemoteResult,
  SurveyPayload,
} from "@/types/survey-publish";
import { isDeepEqual } from "@/utils/object/isDeepEqual";
import { toStableJson } from "@/utils/object/toStableJson";

import { assertSenderDraft, type Sender } from "./assertSenderDraft";
import { OwnershipError } from "./OwnershipError";
import { remapIds } from "./remapIds";

interface ResumeOptions {
  read: typeof getSurvey;
  sender: Sender;
}

// A payload to compare a copy by. It is without the ids of its questions and
// sections: a write that broke off did not tell all of them. The answers of a
// question are in one fixed order, each as many times as it occurs: the API
// can return them in another order than they were sent in, and only the end of
// a whole send brings it back (`restoreAnswerOrder`).
const toContent = ({ questions, sections, ...rest }: SurveyPayload) => ({
  ...rest,
  questions: questions.map(({ request }) => ({
    ...request,
    possibleAnswers: request.possibleAnswers.map(toStableJson).sort(),
  })),
  sections: sections.map(({ request }) => request),
});

// Whether a copy holds just what a write of `attempt` leaves: all of it, or,
// for a new survey (`isStart`), its first part - the survey goes with as many
// questions as one request takes, then the other questions, its axes and its
// result sections one after another.
const isLeftBy = (
  attempt: SurveyPayload,
  copy: SurveyPayload,
  isStart: boolean,
): boolean => {
  const written = toContent(copy);
  const whole = toContent(attempt);

  return isDeepEqual(
    written,
    isStart
      ? {
          ...whole,
          questions: whole.questions.slice(0, written.questions.length),
          axes: whole.axes.slice(0, written.axes.length),
          sections: whole.sections.slice(0, written.sections.length),
        }
      : whole,
  );
};

// The API ids of a copy read back, by the draft's ids.
const toDraftKeys = (
  apiIds: Record<string, string>,
  draftIds: Record<string, string>,
): Record<string, string> =>
  Object.fromEntries(
    Object.keys(apiIds).map((apiId) => [remapIds(apiId, draftIds), apiId]),
  );

// The link of a copy a write broke off on, with what the API holds of the
// copy now, so the next write goes on from there. The copy is read back with
// the draft's ids; a part the link has no id of keeps the API's, so the next
// write removes it and writes the draft's own. A copy that may have been
// changed by another device since is "moved-on". A new survey that was never
// whole is given up instead, also when it is not the sender's, and so is any
// copy that is gone from the API: the next write makes another. Rejects when
// the API cannot be asked.
export const resumeSurveyCopy = async (
  http: AxiosInstance,
  { attempt, ...link }: PublicationLink & { attempt: SurveyPayload },
  { read, sender }: ResumeOptions,
): Promise<RemoteResult<PublicationLink>> => {
  const refused: RemoteResult<PublicationLink> = link.sent
    ? { ok: false, error: "moved-on" }
    : { ok: true, value: link };

  try {
    if (!link.sent)
      await assertSenderDraft(
        http,
        link.surveyId,
        attempt.fields.defaultLanguage,
        sender,
      );
  } catch (error) {
    if (error instanceof OwnershipError) return refused;

    throw error;
  }

  const state = await readCopyState(http, link.surveyId).catch(
    (error: unknown) => {
      if (isNotFound(toApiFailure(error))) return undefined;

      throw error;
    },
  );

  if (!state) return { ok: true, value: { ...link, sent: null } };

  const { fingerprint, status } = state;

  if (!EDITABLE_PUBLICATION_STATUSES.includes(status)) return refused;

  const copy = await readSurveyFromApi(link.surveyId, read);

  if (!copy.ok) return { ok: false, error: "unreachable" };

  const linked = toLinkedPublication(copy.draft, link.surveyId);

  if (!linked?.sent) return refused;

  const draftIds = Object.fromEntries(
    [link.ids, link.questionIds, link.sectionIds].flatMap((ids) =>
      Object.entries(ids).map(([draftId, apiId]) => [apiId, draftId]),
    ),
  );
  const sent = remapIds(linked.sent, draftIds);
  const isStart = !link.sent && link.fingerprint === undefined;

  if (link.fingerprint !== fingerprint && !isLeftBy(attempt, sent, isStart))
    return refused;

  return {
    ok: true,
    value: {
      ...link,
      sent,
      ids: toDraftKeys(linked.ids, draftIds),
      questionIds: toDraftKeys(linked.questionIds, draftIds),
      sectionIds: toDraftKeys(linked.sectionIds, draftIds),
      fingerprint,
    },
  };
};
