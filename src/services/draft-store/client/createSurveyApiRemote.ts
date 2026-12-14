import type { AxiosInstance } from "axios";
import {
  EDITABLE_PUBLICATION_STATUSES,
  PUBLICATION_STATUSES_BY_API_STATUS as STATUSES,
} from "@/constants/draft-store";
import type { getSurvey } from "@/services/api/client/getSurvey";
import { getCurrentAccount } from "@/services/auth/client/getCurrentAccount";
import { toSurveyPayload } from "@/services/draft-store/utils/api-publish/toSurveyPayload";
import { withoutImages } from "@/services/draft-store/utils/api-publish/withoutImages";
import { needsNewSurvey } from "@/services/draft-store/utils/api-remote/needsNewSurvey";
import { readSurveyApiFeatures } from "@/services/draft-store/utils/api-remote/readSurveyApiFeatures";
import { toRemoteError } from "@/services/draft-store/utils/api-remote/toRemoteError";
import { updateSurveyCopy } from "@/services/draft-store/utils/api-remote/updateSurveyCopy";
import { writeSurveyCopy } from "@/services/draft-store/utils/api-remote/writeSurveyCopy";
import { publishVersion } from "@/services/draft-store/utils/api-version/publishVersion";
import { readVersionTarget } from "@/services/draft-store/utils/api-version/readVersionTarget";
import { readReviewStatuses } from "@/services/draft-store/utils/publication/readReviewStatuses";
import { changeQuizStatus } from "@/services/owner-quizzes/client/changeQuizStatus";
import { deleteQuiz } from "@/services/owner-quizzes/client/deleteQuiz";
import { listOwnedQuizzes } from "@/services/owner-quizzes/client/listOwnedQuizzes";
import type { QuizStatusChangeResult } from "@/types/my-quizzes";
import type {
  DraftRemote,
  PublicationLink,
  RemoteError,
  RemoteResult,
} from "@/types/survey-publish";
import { hasAdminSession } from "@/utils/auth/hasAdminSession";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";

const CHANGE_ERRORS: Record<
  Exclude<QuizStatusChangeResult, { ok: true }>["error"],
  RemoteError
> = {
  "signed-out": "signed-out",
  forbidden: "forbidden",
  "not-found": "refused",
  conflict: "not-draft",
  failed: "unreachable",
};

const fail = (
  error: RemoteError,
  link?: PublicationLink,
): RemoteResult<never> => ({ ok: false, error, link });

// The editor's side of the API (mypolitics-survey-producer-api): the only
// module that writes a draft's copy there, through the account's client
// (the session cookie). A copy its owner can still edit (a draft, or one
// sent back for fixes) is updated in place; any other - published, rejected
// or removed - is left alone, and a new survey is written. A send is refused
// before any write for a person without a session and for a quiz in a
// language the API does not have. An admin session sends like a creator,
// except that the API gives its new survey no owner: the survey is then read
// by its id, not from the account's list, and the moderation panel is where
// it is found. The logo and the banner go to the API only from an admin.
// An admin session can also replace a published quiz with a draft read from
// it, as its new version (`publishVersion`). Every send holds only what the
// API in use takes (`readSurveyApiFeatures`).
export const createSurveyApiRemote = (
  http: AxiosInstance,
  createId: () => string = createDraftId,
  read?: typeof getSurvey, // how a quiz is read back from the API
): DraftRemote => ({
  publish: async (draft, link) => {
    const account = await getCurrentAccount(http).catch(() => null);

    if (!account) return fail("signed-out");
    const isAdmin = hasAdminSession(account);
    const built = toSurveyPayload(draft, await readSurveyApiFeatures(http));

    if (!built.ok) return fail("language");

    const payload = isAdmin ? built.payload : withoutImages(built.payload);
    const canUpdate =
      !!link?.sent &&
      EDITABLE_PUBLICATION_STATUSES.includes(link.status) &&
      !needsNewSurvey(link.sent, payload);
    let progress = link;

    try {
      const copy =
        link?.sent && canUpdate
          ? await updateSurveyCopy(
              http,
              { ...link, sent: link.sent },
              payload,
              createId,
              isAdmin,
            )
          : await writeSurveyCopy(http, draft.id, payload, {
              createId,
              previous: link,
              onProgress: (written) => {
                progress = written;
              },
              sender: { accountId: account.id, isAdmin },
            });
      const change = await changeQuizStatus(
        http,
        copy.surveyId,
        "READY_FOR_REVIEW",
      );

      // The copy is whole, only its status did not change: it stays
      // trusted, and the next send only asks for the review again.
      if (!change.ok) return fail(CHANGE_ERRORS[change.error], copy);

      return {
        ok: true,
        value: {
          ...copy,
          status: STATUSES[change.status],
          reviewNote: change.reviewNote ?? undefined,
        },
      };
    } catch (error) {
      return fail(
        toRemoteError(error),
        progress && { ...progress, sent: null },
      );
    }
  },

  withdraw: async (link) => {
    const change = await changeQuizStatus(http, link.surveyId, "DRAFT");

    if (!change.ok) return fail(CHANGE_ERRORS[change.error]);

    return {
      ok: true,
      value: {
        ...link,
        status: STATUSES[change.status],
        reviewNote: change.reviewNote ?? undefined,
      },
    };
  },

  // An admin session reads each copy by its id: what it sent has no owner,
  // so the account's list does not have it.
  statuses: async (surveyIds) => {
    try {
      const account = await getCurrentAccount(http);

      if (!account) return fail("signed-out");

      if (hasAdminSession(account)) {
        const read = await readReviewStatuses(http, surveyIds);

        return read === "signed-out"
          ? fail("signed-out")
          : { ok: true, value: read };
      }

      const owned = await listOwnedQuizzes(http, "pl");

      if (!owned) return fail("signed-out");

      return {
        ok: true,
        value: owned.map((quiz) => ({
          surveyId: quiz.id,
          status: STATUSES[quiz.status],
          isPublic: quiz.isPublic,
          reviewNote: quiz.reviewNote?.trim() || undefined,
        })),
      };
    } catch {
      return fail("unreachable");
    }
  },

  // A copy gone already (404) counts as deleted.
  remove: async (link) => {
    const removed = await deleteQuiz(http, link.surveyId);

    if (removed.ok || removed.error === "not-found")
      return { ok: true, value: undefined };

    return fail(CHANGE_ERRORS[removed.error]);
  },

  versionTarget: async (sourceSurveyId) => {
    const account = await getCurrentAccount(http).catch(() => null);

    return account
      ? readVersionTarget(http, account, sourceSurveyId).catch(() => undefined)
      : undefined;
  },

  publishVersion: async (draft, sourceSurveyId, reason) => {
    const account = await getCurrentAccount(http).catch(() => null);

    if (!account) return fail("signed-out");
    if (!hasAdminSession(account)) return fail("forbidden");

    return publishVersion(http, account, draft, sourceSurveyId, reason, {
      createId,
      read,
      features: await readSurveyApiFeatures(http),
    }).catch((error: unknown) => fail(toRemoteError(error)));
  },
});
