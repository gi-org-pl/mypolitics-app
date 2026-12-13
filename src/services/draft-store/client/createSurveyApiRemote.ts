import type { AxiosInstance } from "axios";

import { EDITABLE_PUBLICATION_STATUSES } from "@/constants/draft-store";
import { getCurrentAccount } from "@/services/auth/client/getCurrentAccount";
import { toSurveyPayload } from "@/services/draft-store/utils/api-publish/toSurveyPayload";
import { withoutImages } from "@/services/draft-store/utils/api-publish/withoutImages";
import { needsNewSurvey } from "@/services/draft-store/utils/api-remote/needsNewSurvey";
import { toRemoteError } from "@/services/draft-store/utils/api-remote/toRemoteError";
import { updateSurveyCopy } from "@/services/draft-store/utils/api-remote/updateSurveyCopy";
import { writeSurveyCopy } from "@/services/draft-store/utils/api-remote/writeSurveyCopy";
import { changeQuizStatus } from "@/services/owner-quizzes/client/changeQuizStatus";
import { deleteQuiz } from "@/services/owner-quizzes/client/deleteQuiz";
import { listOwnedQuizzes } from "@/services/owner-quizzes/client/listOwnedQuizzes";
import type {
  OwnedQuizStatus,
  QuizStatusChangeResult,
} from "@/types/my-quizzes";
import type {
  DraftRemote,
  PublicationLink,
  PublicationStatus,
  RemoteError,
  RemoteResult,
} from "@/types/survey-publish";
import { hasAdminSession } from "@/utils/auth/hasAdminSession";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";

const STATUSES = {
  DRAFT: "draft",
  READY_FOR_REVIEW: "in_review",
  BACK_FOR_FIXES: "back_for_fixes",
  PUBLISHED: "approved",
  NEWER_VERSION_PUBLISHED: "replaced",
  REJECTED: "rejected",
  REMOVED: "removed",
} as const satisfies Record<OwnedQuizStatus, PublicationStatus>;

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
// before any write for a person without a session, for an admin unless the
// send updates a copy in place - the API gives an admin's new survey no
// owner, so it would belong to nobody - and for a quiz in a language the API
// does not have. The logo and the banner go to the API only from an admin.
export const createSurveyApiRemote = (
  http: AxiosInstance,
  createId: () => string = createDraftId,
): DraftRemote => ({
  publish: async (draft, link) => {
    const account = await getCurrentAccount(http).catch(() => null);

    if (!account) return fail("signed-out");
    const isAdmin = hasAdminSession(account);

    if (isAdmin && !link?.sent) return fail("admin");

    const built = toSurveyPayload(draft);

    if (!built.ok) return fail("language");

    const payload = isAdmin ? built.payload : withoutImages(built.payload);
    const canUpdate =
      !!link?.sent &&
      EDITABLE_PUBLICATION_STATUSES.includes(link.status) &&
      !needsNewSurvey(link.sent, payload);

    if (isAdmin && !canUpdate) return fail("admin");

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

  statuses: async () => {
    try {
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
});
