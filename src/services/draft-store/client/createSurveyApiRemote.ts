import type { AxiosInstance } from "axios";
import {
  EDITABLE_PUBLICATION_STATUSES,
  PUBLICATION_STATUSES_BY_API_STATUS as STATUSES,
} from "@/constants/draft-store";
import type { getSurvey } from "@/services/api/client/getSurvey";
import { getCurrentAccount } from "@/services/auth/client/getCurrentAccount";
import { getSurveyDraft } from "@/services/draft-store/utils/account-sync/getSurveyDraft";
import { readCopyState } from "@/services/draft-store/utils/account-sync/readCopyState";
import { toSavablePayload } from "@/services/draft-store/utils/account-sync/toSavablePayload";
import { readSurveyFromApi } from "@/services/draft-store/utils/api-import/readSurveyFromApi";
import { toSurveyPayload } from "@/services/draft-store/utils/api-publish/toSurveyPayload";
import { withoutImages } from "@/services/draft-store/utils/api-publish/withoutImages";
import { findSaveRefusal } from "@/services/draft-store/utils/api-remote/findSaveRefusal";
import { needsNewSurvey } from "@/services/draft-store/utils/api-remote/needsNewSurvey";
import { OwnershipError } from "@/services/draft-store/utils/api-remote/OwnershipError";
import { restoreAnswerOrder } from "@/services/draft-store/utils/api-remote/restoreAnswerOrder";
import { resumeSurveyCopy } from "@/services/draft-store/utils/api-remote/resumeSurveyCopy";
import { toBrokenOffLink } from "@/services/draft-store/utils/api-remote/toBrokenOffLink";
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
import type { QuizDraft } from "@/types/quiz-draft";
import type {
  DraftRemote,
  PublicationLink,
  RemoteError,
  RemoteResult,
  SurveyPayload,
} from "@/types/survey-publish";
import { hasAdminSession } from "@/utils/auth/hasAdminSession";
import { isDeepEqual } from "@/utils/object/isDeepEqual";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";

const CHANGE_ERRORS: Record<
  Exclude<QuizStatusChangeResult, { ok: true }>["error"],
  RemoteError
> = {
  "signed-out": "signed-out",
  forbidden: "forbidden",
  "not-found": "refused",
  conflict: "not-draft",
  unreachable: "unreachable",
  failed: "unreachable",
  "not-ready": "not-ready",
};

// Taking a copy back and deleting it tell an API that refused, in whatever
// way, from one that did not answer: only then can the copy still go.
const toCopyRefusal = (error: keyof typeof CHANGE_ERRORS): RemoteError =>
  error === "failed" ? "refused" : CHANGE_ERRORS[error];

const fail = (
  error: RemoteError,
  link?: PublicationLink,
): RemoteResult<never> => ({ ok: false, error, link });

// The editor's side of the API (mypolitics-survey-producer-api): the only
// module that writes a draft's copy there, through the account's client
// (the session cookie). A copy its owner can still edit (a draft, or one
// sent back for fixes) is updated in place; any other - published, rejected
// or removed - is left alone, and a new survey is written. A write is
// refused before anything is sent for a person without a session, for a
// creator whose draft another account keeps, and for a quiz in a language
// the API does not have. An admin session sends like a
// creator, except that the API gives its new survey no owner: the survey is
// then read by its id, not from the account's list, and the admin is made its
// owner (`claimSenderDraft`). The logo and the banner go to the API only from
// an admin. An admin session can also replace a published quiz with a draft
// read from it, as its new version (`publishVersion`). Both sessions keep a
// draft on the account as it is edited (`save`), an admin's only what is the
// admin's own: a copy the admin does not own is left alone, and a draft read
// from the API never becomes a new survey by a save, as it is there to
// replace its quiz.
export const createSurveyApiRemote = (
  http: AxiosInstance,
  createId: () => string = createDraftId,
  read?: typeof getSurvey, // how a quiz is read back from the API
): DraftRemote => {
  // Writes the copy - the payload of the draft for a send, what
  // `toSavablePayload` keeps of it for a save - and tells what the account
  // holds of it afterwards. A copy a write broke off on is given back with
  // that write's payload, and the next write goes on from what the API holds
  // of it: it stops when another device may have changed the copy since. A
  // new survey the sender may not keep writing is given back without its
  // payload, so the next write makes another. A send also brings back the
  // order of the answers, a copy a save wrote included.
  const write = async (
    draft: QuizDraft,
    known: PublicationLink | undefined,
    isSave: boolean,
    onProgress?: (link: PublicationLink) => void,
  ): Promise<RemoteResult<PublicationLink>> => {
    // A save made while the session cannot be read is tried again later.
    const account = await getCurrentAccount(http).catch(() =>
      isSave ? undefined : null,
    );

    if (account === undefined) return fail("unreachable");
    if (!account) return fail("signed-out");
    const isAdmin = hasAdminSession(account);

    if (
      (isSave || !isAdmin) &&
      known?.accountId &&
      known.accountId !== account.id
    )
      return fail("forbidden");

    const isVersionOnly = isSave && isAdmin && draft.source?.kind === "api";

    if (isVersionOnly && !known) return fail("forbidden");

    const accountId = isAdmin ? known?.accountId : account.id;
    const sender = {
      accountId: account.id,
      isAdmin,
      isAuthor: !known?.accountId || known.accountId === account.id,
    };

    const built = toSurveyPayload(draft);

    if (!built.ok) return fail("language");

    const full = isAdmin ? built.payload : withoutImages(built.payload);
    const isEditable =
      !!known && EDITABLE_PUBLICATION_STATUSES.includes(known.status);
    let link = known;

    if (isSave && isAdmin && known?.sent && isEditable) {
      const refusal = await findSaveRefusal(http, known.surveyId, account.id);

      if (refusal) return fail(refusal);
    }

    if (known?.attempt && isEditable) {
      const resumed = await resumeSurveyCopy(
        http,
        { ...known, attempt: known.attempt },
        {
          read: read ?? getSurveyDraft,
          sender,
        },
      ).catch((error: unknown) => fail(toRemoteError(error)));

      if (!resumed.ok) return resumed;

      link = resumed.value;
    }

    const canUpdate =
      !!link?.sent && isEditable && !needsNewSurvey(link.sent, full);

    if (isVersionOnly && !canUpdate) return fail("forbidden");

    const payload: SurveyPayload | undefined = isSave
      ? toSavablePayload(full, canUpdate ? link?.sent : undefined)
      : full;

    if (!payload) return fail("untitled");

    const isPartial = !isDeepEqual(payload, full);

    // Nothing to save: the account has the copy as this browser knows it.
    if (isSave && canUpdate && link?.sent && isDeepEqual(link.sent, payload))
      return { ok: true, value: { ...link, accountId, isPartial } };

    // The copy being written: none until a new survey exists.
    let progress = canUpdate ? link : undefined;

    // Without a fingerprint nothing tells an own copy from a changed one, and
    // the next write goes ahead.
    if (progress?.fingerprint !== undefined)
      onProgress?.({ ...progress, accountId, attempt: payload });

    try {
      const written =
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
              onProgress: (started) => {
                progress = { ...started, accountId };
                onProgress?.({ ...progress, attempt: payload });
              },
              sender,
            });

      progress = { ...written, accountId };

      const copy = isSave
        ? written
        : await restoreAnswerOrder(http, written, createId);
      const state = await readCopyState(http, copy.surveyId).catch(
        () => undefined,
      );

      return {
        ok: true,
        value: {
          ...copy,
          accountId,
          isPartial,
          status: state?.status ?? copy.status,
          fingerprint: state?.fingerprint,
        },
      };
    } catch (error) {
      const reason = toRemoteError(error);

      if (!progress || error instanceof OwnershipError)
        return fail(reason, progress ?? link);

      return fail(reason, await toBrokenOffLink(http, progress, payload));
    }
  };

  return {
    save: (draft, link, onProgress) => write(draft, link, true, onProgress),

    publish: async (draft, link, onProgress) => {
      const written = await write(draft, link, false, onProgress);

      if (!written.ok) return written;

      const copy = written.value;

      onProgress?.(copy);

      const change = await changeQuizStatus(
        http,
        copy.surveyId,
        "READY_FOR_REVIEW",
      );

      // The copy is whole, only its status did not change: it stays
      // trusted, and the next send only asks for the review again. A quiz
      // the API finds incomplete comes back with what it lacks.
      if (!change.ok)
        return {
          ...fail(CHANGE_ERRORS[change.error], copy),
          ...(change.error === "not-ready" && { problems: change.problems }),
        };

      return {
        ok: true,
        value: {
          ...copy,
          status: STATUSES[change.status],
          reviewNote: change.reviewNote ?? undefined,
        },
      };
    },

    inspect: (surveyId) => readCopyState(http, surveyId).catch(() => undefined),

    // A draft of the account read back, also an incomplete one.
    read: async (surveyId) => {
      const copy = await readSurveyFromApi(surveyId, read ?? getSurveyDraft);

      if (copy.ok) return { ok: true, value: copy.draft };

      return fail(copy.error === "not-found" ? "refused" : "unreachable");
    },

    withdraw: async (link) => {
      const change = await changeQuizStatus(http, link.surveyId, "DRAFT");

      if (!change.ok) return fail(toCopyRefusal(change.error));

      return {
        ok: true,
        value: {
          ...link,
          status: STATUSES[change.status],
          reviewNote: change.reviewNote ?? undefined,
        },
      };
    },

    // An admin session reads each copy by its id: the account's list lacks a
    // copy the admin does not own.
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

      return fail(toCopyRefusal(removed.error));
    },

    versionTarget: async (sourceSurveyId) => {
      const account = await getCurrentAccount(http).catch(() => null);

      return account
        ? readVersionTarget(http, account, sourceSurveyId).catch(
            () => undefined,
          )
        : undefined;
    },

    publishVersion: async (draft, sourceSurveyId, reason) => {
      const account = await getCurrentAccount(http).catch(() => null);

      if (!account) return fail("signed-out");
      if (!hasAdminSession(account)) return fail("forbidden");

      return publishVersion(http, account, draft, sourceSurveyId, reason, {
        createId,
        read,
      }).catch((error: unknown) => fail(toRemoteError(error)));
    },
  };
};
