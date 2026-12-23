import type { AxiosInstance } from "axios";

import { PUBLICATION_STATUSES_BY_API_STATUS } from "@/constants/draft-store";
import { changeSurveyStatus } from "@/services/admin/client/changeSurveyStatus";
import { getSurveyReview } from "@/services/admin/client/getSurveyReview";
import { setSurveyOwner } from "@/services/admin/client/setSurveyOwner";
import { getResultSections } from "@/services/api/client/getResultSections";
import type { getSurvey } from "@/services/api/client/getSurvey";
import { readSurveyFromApi } from "@/services/draft-store/utils/api-import/readSurveyFromApi";
import { toSurveyPayload } from "@/services/draft-store/utils/api-publish/toSurveyPayload";
import { needsNewSurvey } from "@/services/draft-store/utils/api-remote/needsNewSurvey";
import { restoreAnswerOrder } from "@/services/draft-store/utils/api-remote/restoreAnswerOrder";
import { toRemoteError } from "@/services/draft-store/utils/api-remote/toRemoteError";
import { updateSurveyCopy } from "@/services/draft-store/utils/api-remote/updateSurveyCopy";
import { changeQuizStatus } from "@/services/owner-quizzes/client/changeQuizStatus";
import { startNewVersion } from "@/services/owner-quizzes/client/startNewVersion";
import type { AdminFailure } from "@/types/admin";
import type { Account } from "@/types/auth";
import type { QuizDraft } from "@/types/quiz-draft";
import type {
  PublicationLink,
  RemoteError,
  RemoteResult,
} from "@/types/survey-publish";

import { toVersionLink } from "./toVersionLink";
import { withStoredSections } from "./withStoredSections";

interface VersionOptions {
  createId: () => string;
  read?: typeof getSurvey; // how a quiz is read from the API
  readSections?: typeof getResultSections; // and the sections it stores
}

const fail = (error: RemoteError): RemoteResult<never> => ({
  ok: false,
  error,
});

// A refusal of the panel's endpoints in the editor's words: the quiz is gone,
// changed hands or is not published any more.
const fromAdmin = ({ kind }: AdminFailure): RemoteError => {
  if (kind === "signed-out") return "signed-out";
  if (kind === "failed") return "unreachable";

  return kind === "invalid" ? "refused" : "source-changed";
};

// Replaces a published quiz with a draft read from it, as an admin session:
// 1. the quiz is read again - still published, with no owner or the admin's,
//    and in the draft's languages (a version cannot change them);
// 2. with no owner, the admin becomes it (PUT /v1/survey/:id/owner) - only an
//    owner may start a new version;
// 3. the new version is started (POST /v1/survey/:id/edit), or the one in
//    progress is taken;
// 4. the version is brought to the draft in place (`toVersionLink`), and
//    sent for review;
// 5. a reviewer's session publishes it at once, which retires the published
//    quiz and moves its addresses to the version.
// The reason goes with the owner and the publication. A draft whose
// languages are not the quiz's is refused before anything is written.
// What was done before a failed step stays: a second try takes the version
// in progress and brings it to the draft. A failure after the owner step
// says so (`ownerAssigned`), so the admin learns that the quiz is theirs
// now.
export const publishVersion = async (
  http: AxiosInstance,
  account: Pick<Account, "id" | "roles">,
  draft: QuizDraft,
  sourceSurveyId: string,
  reason: string,
  { createId, read, readSections }: VersionOptions,
): Promise<RemoteResult<PublicationLink>> => {
  const built = toSurveyPayload(draft);

  if (!built.ok) return fail("language");

  const review = await getSurveyReview(http, sourceSurveyId);

  if (review.kind !== "read") return fail(fromAdmin(review));

  const owner = review.item.ownerAccountId;

  if (
    review.item.status !== "PUBLISHED" ||
    (owner !== undefined && owner !== account.id)
  )
    return fail("source-changed");

  const published = await readSurveyFromApi(sourceSurveyId, read);

  if (!published.ok) return fail("unreachable");

  const publishedPayload = toSurveyPayload(published.draft);

  if (
    !publishedPayload.ok ||
    needsNewSurvey(publishedPayload.payload, built.payload)
  )
    return fail("languages-changed");

  if (owner === undefined) {
    const assigned = await setSurveyOwner(
      http,
      sourceSurveyId,
      account.id,
      reason,
    );

    if (assigned.kind !== "assigned") return fail(fromAdmin(assigned));
  }

  const result = await toVersion(
    http,
    account,
    { draft, published: published.draft },
    sourceSurveyId,
    reason,
    { createId, read, readSections },
  );

  if (!result.ok)
    return owner === undefined ? { ...result, ownerAssigned: true } : result;

  return {
    ok: true,
    value: { ...result.value, isPublic: review.item.isPublic },
  };
};

// Steps 3 to 5, for a quiz the admin owns, read as `published`.
const toVersion = async (
  http: AxiosInstance,
  account: Pick<Account, "roles">,
  { draft, published }: { draft: QuizDraft; published: QuizDraft },
  sourceSurveyId: string,
  reason: string,
  { createId, read, readSections = getResultSections }: VersionOptions,
): Promise<RemoteResult<PublicationLink>> => {
  const built = toSurveyPayload(draft);

  if (!built.ok) return fail("language");

  const started = await startNewVersion(http, sourceSurveyId);

  if (!started.ok)
    return fail(
      started.error === "signed-out"
        ? "signed-out"
        : started.error === "failed"
          ? "unreachable"
          : "source-changed",
    );

  const versionId = started.surveyId;
  const version = await readSurveyFromApi(versionId, read);
  const sections = await readSections(versionId, draft.languages.default);

  if (!version.ok || sections === undefined) return fail("unreachable");

  const link = toVersionLink(published, version.draft, draft.id, versionId);

  if (!link?.sent) return fail("language");
  if (needsNewSurvey(link.sent, built.payload))
    return fail("languages-changed");

  let updated: PublicationLink;

  try {
    updated = await updateSurveyCopy(
      http,
      { ...withStoredSections(link, sections), sent: link.sent },
      built.payload,
      createId,
    );
    updated = await restoreAnswerOrder(http, updated, createId);
  } catch (error) {
    return fail(toRemoteError(error));
  }

  const sent = await changeQuizStatus(http, versionId, "READY_FOR_REVIEW");

  if (!sent.ok)
    return fail(sent.error === "signed-out" ? "signed-out" : "refused");

  let status = PUBLICATION_STATUSES_BY_API_STATUS[sent.status];

  // A publication the API does not take leaves the version waiting for
  // review, where the panel can publish it: the send itself is done.
  if (account.roles.includes("REVIEWER")) {
    const published = await changeSurveyStatus(
      http,
      versionId,
      "PUBLISHED",
      reason,
    );

    if (published.kind === "changed")
      status = PUBLICATION_STATUSES_BY_API_STATUS[published.change.status];
  }

  return { ok: true, value: { ...updated, status } };
};
