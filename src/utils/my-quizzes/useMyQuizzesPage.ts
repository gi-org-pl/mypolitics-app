import { useLingui } from "@lingui/react";
import { useCallback, useRef } from "react";

import { importAccountDraft } from "@/services/draft-store/utils/account-sync/importAccountDraft";
import { importNewVersion } from "@/services/draft-store/utils/api-import/importNewVersion";
import { importSurveyFromApi } from "@/services/draft-store/utils/api-import/importSurveyFromApi";
import { getOwnerQuizzesHttp } from "@/services/owner-quizzes/client/getOwnerQuizzesHttp";
import { listOwnedQuizzes } from "@/services/owner-quizzes/client/listOwnedQuizzes";
import type { QuizDraftStore } from "@/types/draft-store";
import type {
  MyQuiz,
  MyQuizOperations,
  MyQuizPreview,
  MyQuizStatus,
  MyQuizzesState,
} from "@/types/my-quizzes";
import { useAuthSession } from "@/utils/auth/useAuthSession";

import { loadMyQuizPreview } from "./loadMyQuizPreview";
import { useMyQuizOperations } from "./useMyQuizOperations";
import { useMyQuizzes } from "./useMyQuizzes";

// The quizzes of the account its owner can still change in place: opened
// here, they stay the account's drafts.
const ACCOUNT_DRAFT_STATUSES: readonly MyQuizStatus[] = ["draft", "returned"];

export interface MyQuizzesPageValue {
  state: MyQuizzesState;
  loadPreview: (quiz: MyQuiz) => Promise<MyQuizPreview | undefined>;
  // Opens a quiz of the account in this browser's drafts: a draft of the
  // account, or one sent back, as the draft of that very quiz (its changes
  // go on to the account); any other as a copy, the start of a new quiz.
  // The draft's id, or nothing when it failed.
  copyToDevice: (quizId: string) => Promise<string | undefined>;
  // Starts a new version of a published quiz of the account and keeps it
  // in this browser's drafts, linked to it; the draft's id, or nothing.
  startNewVersion: (quizId: string) => Promise<string | undefined>;
  operations: MyQuizOperations;
}

// Everything the author's list at /editor reads and does, wired to the app:
// the drafts of the store, the account of the session, the API in the
// language of the page.
export const useMyQuizzesPage = (store: QuizDraftStore): MyQuizzesPageValue => {
  const { i18n } = useLingui();
  const { session, refresh } = useAuthSession();
  const language = i18n.locale;

  // No list means no session: one the app still holds has ended, so it is
  // read again, for the header and the rest of the app.
  const loadOwned = useCallback(async () => {
    const owned = await listOwnedQuizzes(getOwnerQuizzesHttp(), language);

    if (!owned) void refresh();

    return owned;
  }, [language, refresh]);
  const loadPreview = useCallback(
    (quiz: MyQuiz) => loadMyQuizPreview(quiz, { store, language }),
    [store, language],
  );
  const state = useMyQuizzes(store, session, loadOwned);
  const accountQuizzesRef = useRef(state.quizzes);

  accountQuizzesRef.current = state.quizzes;

  const copyToDevice = useCallback(
    async (quizId: string) => {
      const quiz = accountQuizzesRef.current.find(
        ({ id, source }) => id === quizId && source === "account",
      );

      if (quiz && ACCOUNT_DRAFT_STATUSES.includes(quiz.status))
        return importAccountDraft(quiz, store);

      const copied = await importSurveyFromApi(quizId, store);

      return copied.ok ? copied.draft.id : undefined;
    },
    [store],
  );

  const startNewVersion = useCallback(
    (quizId: string) =>
      importNewVersion(quizId, store, getOwnerQuizzesHttp()).catch(
        () => undefined,
      ),
    [store],
  );

  return {
    state,
    loadPreview,
    copyToDevice,
    startNewVersion,
    operations: useMyQuizOperations(store),
  };
};
