import { useLingui } from "@lingui/react";
import { useCallback } from "react";

import { importNewVersion } from "@/services/draft-store/utils/api-import/importNewVersion";
import { importSurveyFromApi } from "@/services/draft-store/utils/api-import/importSurveyFromApi";
import { getOwnerQuizzesHttp } from "@/services/owner-quizzes/client/getOwnerQuizzesHttp";
import { listOwnedQuizzes } from "@/services/owner-quizzes/client/listOwnedQuizzes";
import type { QuizDraftStore } from "@/types/draft-store";
import type {
  MyQuiz,
  MyQuizOperations,
  MyQuizPreview,
  MyQuizzesState,
} from "@/types/my-quizzes";
import { useAuthSession } from "@/utils/auth/useAuthSession";

import { loadMyQuizPreview } from "./loadMyQuizPreview";
import { useMyQuizOperations } from "./useMyQuizOperations";
import { useMyQuizzes } from "./useMyQuizzes";

export interface MyQuizzesPageValue {
  state: MyQuizzesState;
  loadPreview: (quiz: MyQuiz) => Promise<MyQuizPreview | undefined>;
  // Copies a quiz of the account into this browser's drafts; the new
  // draft's id, or nothing when the copy failed.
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
  const { session } = useAuthSession();
  const language = i18n.locale;

  const loadOwned = useCallback(
    () => listOwnedQuizzes(getOwnerQuizzesHttp(), language),
    [language],
  );
  const loadPreview = useCallback(
    (quiz: MyQuiz) => loadMyQuizPreview(quiz, { store, language }),
    [store, language],
  );
  const copyToDevice = useCallback(
    async (quizId: string) => {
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
    state: useMyQuizzes(store, session, loadOwned),
    loadPreview,
    copyToDevice,
    startNewVersion,
    operations: useMyQuizOperations(store),
  };
};
