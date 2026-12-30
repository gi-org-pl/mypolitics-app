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
// wait for the account, and an account that fails leaves them on screen,
// with the quizzes it gave before.
export const useMyQuizzes = (
  store: Pick<QuizDraftStore, "list" | "subscribe">,
  session: AuthSession,
  loadOwned: () => Promise<OwnedQuiz[] | null>,
): MyQuizzesState => {
  const [drafts, setDrafts] = useState<DraftSummary[] | undefined>(undefined);
  // Every copy listed as a draft so far, also of a draft deleted since.
  const knownCopyIdsRef = useRef(new Set<string>());
  const [account, setAccount] = useState<AccountPart>(LOADING);
  const [attempt, setAttempt] = useState(0);
  // The latest loader, read when the account is asked: a loader written
  // inline by the page is a new function on every render, and must not ask
  // the account again each time.
  const loadOwnedRef = useRef(loadOwned);
  loadOwnedRef.current = loadOwned;

  useEffect(() => {
    let isCurrent = true;
    const show = (summaries: DraftSummary[]) => {
      if (!isCurrent) return;

      for (const { publication } of summaries)
        if (publication) knownCopyIdsRef.current.add(publication.surveyId);
      setDrafts(summaries);
    };
    const read = () =>
      store.list(show).then(
        show,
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
    // `attempt` reads the drafts with the account: one may have got its copy
    // there since, which the store does not tell.
  }, [store, attempt]);

  const isSignedIn = session.status === "signed-in";
  const isKnown = session.status !== "unknown";

  useEffect(() => {
    if (!isKnown) return;

    if (!isSignedIn) {
      setAccount(SIGNED_OUT);
      return;
    }

    let isCurrent = true;
    setAccount(({ quizzes }) => ({ state: "loading", quizzes }));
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
        if (isCurrent)
          setAccount(({ quizzes }) => ({ state: "failed", quizzes }));
      },
    );

    return () => {
      isCurrent = false;
    };
    // `attempt` asks again, after a failure or a change.
  }, [isKnown, isSignedIn, attempt]);

  // Until the account answers, the quizzes it gave before stay, without the
  // deleted one.
  const retry = useCallback((deletedId?: string) => {
    setAccount(({ state, quizzes }) => ({
      state,
      quizzes: quizzes.filter(({ id }) => id !== deletedId),
    }));
    setAttempt((count) => count + 1);
  }, []);
  // The account's copy of a draft listed here is listed once, as its draft,
  // so the account's quizzes wait until the drafts are known.
  // In quizzes the account gave before, the copy of a draft deleted since is
  // left out too: it is deleted with its draft.
  const quizzes = useMemo(() => {
    if (!drafts) return [];

    const copies = new Map(account.quizzes.map((quiz) => [quiz.id, quiz]));
    const copyIds =
      account.state === "ready"
        ? new Set(drafts.map(({ publication }) => publication?.surveyId))
        : knownCopyIdsRef.current;

    return [
      ...drafts.map((summary) =>
        toMyQuizFromDraft(
          summary,
          copies.get(summary.publication?.surveyId ?? ""),
          copies.get(summary.source?.surveyId ?? ""),
        ),
      ),
      ...account.quizzes.filter(({ id }) => !copyIds.has(id)),
    ];
  }, [drafts, account]);

  return {
    isLoading: drafts === undefined,
    quizzes,
    account: account.state,
    retry,
  };
};
