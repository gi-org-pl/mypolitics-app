import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { useMemo } from "react";

import { duplicateDraft } from "@/services/draft-store/utils/duplicateDraft";
import { exportDraft } from "@/services/draft-store/utils/exportDraft";
import { importDraftFile } from "@/services/draft-store/utils/importDraftFile";
import { AccountUnreachableError } from "@/services/draft-store/utils/publication/AccountUnreachableError";
import { changeQuizStatus } from "@/services/owner-quizzes/client/changeQuizStatus";
import { deleteQuiz } from "@/services/owner-quizzes/client/deleteQuiz";
import { getOwnerQuizzesHttp } from "@/services/owner-quizzes/client/getOwnerQuizzesHttp";
import type { QuizDraftStore } from "@/types/draft-store";
import type { MyQuizOperations } from "@/types/my-quizzes";
import { downloadTextFile } from "@/utils/file/downloadTextFile";
import { readFileText } from "@/utils/file/readFileText";

import { checkAccount } from "./review/checkAccount";
import { checkDraftForReview } from "./review/checkDraftForReview";
import { sendDraftForReview } from "./review/sendDraftForReview";

const succeeds = (task: () => Promise<unknown>) =>
  task().then(
    () => true,
    () => false,
  );

// What the author's list does with one quiz, wired to the given store and
// to the API: the drafts of this browser are duplicated, saved as files,
// deleted, sent for review and taken back from it here; a quiz of the
// account changes its status on the API, and a draft of the account is
// deleted there. A copy is named in the language of the page.
export const useMyQuizOperations = (
  store: QuizDraftStore,
): MyQuizOperations => {
  const { i18n } = useLingui();

  return useMemo(
    () => ({
      duplicate: async (quizId) => {
        const copy = await duplicateDraft(store, quizId, {
          toCopyTitle: (title) => i18n._(msg`${title} (kopia)`),
        }).catch(() => undefined);

        return copy !== undefined;
      },
      exportFile: async (quizId) => {
        const loaded = await store.load(quizId).catch(() => undefined);

        if (!loaded?.ok) return false;

        return succeeds(async () => {
          const { fileName, content } = await exportDraft(loaded.draft, store);

          downloadTextFile(fileName, content);
        });
      },
      remove: (quizId) =>
        store.remove(quizId).then(
          (keptCopy) => (keptCopy ? { keptCopy } : true),
          (error: unknown) =>
            error instanceof AccountUnreachableError && "unreachable",
        ),
      withdrawDraft: async (quizId) => {
        const loaded = await store.load(quizId).catch(() => undefined);

        if (!loaded?.ok) return false;

        const withdrawn = await store
          .withdraw(quizId, loaded.draft.revision)
          .catch(() => undefined);

        // The list may show an older status: a quiz that already came back
        // to its author became a draft again when it was read above.
        return (
          withdrawn !== undefined &&
          (withdrawn.ok || withdrawn.error === "not-in-review")
        );
      },
      checkDraft: (quizId) => checkDraftForReview(store, quizId),
      sendDraft: (quizId) => sendDraftForReview(store, quizId),
      checkAccount: () => checkAccount(getOwnerQuizzesHttp()),
      changeStatus: (quizId, status) =>
        changeQuizStatus(getOwnerQuizzesHttp(), quizId, status),
      deleteQuiz: (quizId) => deleteQuiz(getOwnerQuizzesHttp(), quizId),
      importFile: async (file) => {
        const read = await readFileText([file]);

        if (!read || "isUnreadable" in read) {
          return { ok: false, error: "not-json" };
        }

        return importDraftFile(read.text, store, { fileName: read.name }).catch(
          () => ({ ok: false as const, error: "storage" as const }),
        );
      },
    }),
    [store, i18n],
  );
};
