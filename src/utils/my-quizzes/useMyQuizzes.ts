import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { MY_QUIZZES_HIDDEN_STATUSES } from "@/constants/my-quizzes";
import type { AuthSession } from "@/types/auth";
import type { QuizDraftStore } from "@/types/draft-store";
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
  const [drafts, setDrafts] = useState<MyQuiz[] | undefined>(undefined);
  // The account's copies of the drafts listed here: each is listed once, as
  // its draft.
  const [copyIds, setCopyIds] = useState<ReadonlySet<string>>(new Set());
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
          if (!isCurrent) return;
          setDrafts(summaries.map(toMyQuizFromDraft));
          setCopyIds(
            new Set(
              summaries.flatMap(({ publication }) =>
                publication ? [publication.surveyId] : [],
              ),
            ),
          );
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
                quizzes: owned
                  .filter(
                    ({ status }) =>
                      !MY_QUIZZES_HIDDEN_STATUSES.includes(status),
                  )
                  .map(toMyQuizFromOwned),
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
  const quizzes = useMemo(
    () => [
      ...(drafts ?? []),
      ...account.quizzes.filter(({ id }) => !copyIds.has(id)),
    ],
    [drafts, account.quizzes, copyIds],
  );

  return {
    isLoading: drafts === undefined,
    quizzes,
    account: account.state,
    retry,
  };
};
