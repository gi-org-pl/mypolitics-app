import type { AxiosInstance } from "axios";

import { getCurrentAccount } from "@/services/auth/client/getCurrentAccount";
import { toSurveyPayload } from "@/services/draft-store/utils/api-publish/toSurveyPayload";
import { needsNewSurvey } from "@/services/draft-store/utils/api-remote/needsNewSurvey";
import { toRemoteError } from "@/services/draft-store/utils/api-remote/toRemoteError";
import { updateSurveyCopy } from "@/services/draft-store/utils/api-remote/updateSurveyCopy";
import { writeSurveyCopy } from "@/services/draft-store/utils/api-remote/writeSurveyCopy";
import { changeQuizStatus } from "@/services/owner-quizzes/client/changeQuizStatus";
import { listOwnedQuizzes } from "@/services/owner-quizzes/client/listOwnedQuizzes";
import type { QuizStatusChangeResult } from "@/types/my-quizzes";
import type {
  DraftRemote,
  PublicationLink,
  PublicationStatus,
  RemoteError,
  RemoteResult,
} from "@/types/survey-publish";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";

const STATUSES = {
  DRAFT: "draft",
  IN_REVIEW: "in_review",
  APPROVED: "approved",
} as const satisfies Record<string, PublicationStatus>;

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
// (the session cookie). A send is refused before any write for a person
// without a session, for an admin - before API #436 an admin's new survey is
// approved and has no owner, so it would take answers at once - and for a
// quiz in a language the API does not have.
export const createSurveyApiRemote = (
  http: AxiosInstance,
  createId: () => string = createDraftId,
): DraftRemote => ({
  publish: async (draft, link) => {
    const account = await getCurrentAccount(http).catch(() => null);

    if (!account) return fail("signed-out");
    if (account.roles.includes("ADMIN")) return fail("admin");

    const built = toSurveyPayload(draft);

    if (!built.ok) return fail("language");

    const { payload } = built;
    let progress = link;

    try {
      const copy =
        link?.sent &&
        link.status === "draft" &&
        !needsNewSurvey(link.sent, payload)
          ? await updateSurveyCopy(
              http,
              { ...link, sent: link.sent },
              payload,
              createId,
            )
          : await writeSurveyCopy(http, draft.id, payload, {
              createId,
              previous: link,
              onProgress: (written) => {
                progress = written;
              },
            });
      const change = await changeQuizStatus(http, copy.surveyId, "IN_REVIEW");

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
});
