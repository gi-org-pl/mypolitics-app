import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { AuthSession } from "@/types/auth";
import type { DraftSummary, QuizDraftStore } from "@/types/draft-store";
import type {
  MyQuiz,
  MyQuizzesAccountState,
  MyQuizzesState,
  OwnedQuiz,
} from "@/types/my-quizzes";

import { toMyQuizFromDraft } from "./toMyQuizFromDraft";
import { toMyQuizFromOwned } from "./toMyQuizFromOwned";

interface AccountPart {
  state: MyQuizzesAccountState;
  quizzes: MyQuiz[];
}

const SIGNED_OUT: AccountPart = { state: "signed-out", quizzes: [] };
const LOADING: AccountPart = { state: "loading", quizzes: [] };

// The author's quiz list: the drafts of this browser, read again
// whenever the store says a draft changed (here or in another tab), and -
// for a signed-in person - the quizzes of their account. The drafts never
// wait for the account, and an account that fails leaves them on screen.
export const useMyQuizzes = (
  store: Pick<QuizDraftStore, "list" | "subscribe">,
  session: AuthSession,
  loadOwned: () => Promise<OwnedQuiz[] | null>,
): MyQuizzesState => {
  const [drafts, setDrafts] = useState<DraftSummary[] | undefined>(undefined);
  const [account, setAccount] = useState<AccountPart>(LOADING);
  const [attempt, setAttempt] = useState(0);
  // The latest loader, read when the account is asked: a loader written
  // inline by the page is a new function on every render, and must not ask
  // the account again each time.
  const loadOwnedRef = useRef(loadOwned);
  loadOwnedRef.current = loadOwned;

  useEffect(() => {
    let isCurrent = true;
    const read = () =>
      store.list().then(
        (summaries) => {
          if (isCurrent) setDrafts(summaries);
        },
        // A store the browser refuses (private mode, a blocked database)
        // holds nothing this page could show.
        () => {
          if (isCurrent) setDrafts([]);
        },
      );

    read();
    const unsubscribe = store.subscribe(() => {
      read();
    });

    return () => {
      isCurrent = false;
      unsubscribe();
    };
  }, [store]);

  const isSignedIn = session.status === "signed-in";
  const isKnown = session.status !== "unknown";

  useEffect(() => {
    if (!isKnown) return;

    if (!isSignedIn) {
      setAccount(SIGNED_OUT);
      return;
    }

    let isCurrent = true;
    setAccount(LOADING);
    loadOwnedRef.current().then(
      (owned) => {
        if (!isCurrent) return;
        setAccount(
          owned
            ? {
                state: "ready",
                quizzes: owned.map(toMyQuizFromOwned),
              }
            : SIGNED_OUT,
        );
      },
      () => {
        if (isCurrent) setAccount({ state: "failed", quizzes: [] });
      },
    );

    return () => {
      isCurrent = false;
    };
    // `attempt` asks again after a failure.
  }, [isKnown, isSignedIn, attempt]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);
  // The account's copy of a draft listed here is listed once, as its draft.
  const quizzes = useMemo(() => {
    const copies = new Map(account.quizzes.map((quiz) => [quiz.id, quiz]));
    const copyIds = new Set(
      (drafts ?? []).map(({ publication }) => publication?.surveyId),
    );

    return [
      ...(drafts ?? []).map((summary) =>
        toMyQuizFromDraft(
          summary,
          copies.get(summary.publication?.surveyId ?? ""),
        ),
      ),
      ...account.quizzes.filter(({ id }) => !copyIds.has(id)),
    ];
  }, [drafts, account.quizzes]);

  return {
    isLoading: drafts === undefined,
    quizzes,
    account: account.state,
    retry,
  };
};
