import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  DRAFT_KEPT_ERRORS,
  PUBLISHED_PUBLICATION_STATUSES,
} from "@/constants/draft-store";
import { DEFAULT_AUTOSAVE_DELAY_MS } from "@/constants/editor";
import { dropUnsavedEdit } from "@/services/draft-store/utils/unsaved-edit/dropUnsavedEdit";
import { keepUnsavedEdit } from "@/services/draft-store/utils/unsaved-edit/keepUnsavedEdit";
import type {
  DraftReviewProblem,
  DraftStoreError,
  NewVersionResult,
  QuizDraftStore,
} from "@/types/draft-store";
import type {
  AutosavedDraft,
  DraftOperation,
  DraftSaveStatus,
} from "@/types/editor";
import type { QuizDraft } from "@/types/quiz-draft";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { sendPosthogOnce } from "@/utils/analytics/sendPosthogOnce";
import { AuthSessionContext } from "@/utils/auth/authSessionContext";
import { useBeforePageLeave } from "@/utils/dom/useBeforePageLeave";

import { useAccountAutosave } from "./useAccountAutosave";

const NO_PROBLEMS: DraftReviewProblem[] = [];

// The draft in memory and its saving: every change is saved `delayMs` after
// the last one, against the revision last stored, so a save after another
// tab's save is a conflict, never an overwrite. Another tab's save is also
// noticed as it happens. A conflict stops saving until the draft is reloaded.
// Each save is followed by the account's (`useAccountAutosave`); another
// device's change of the account's copy is a conflict too, which reloads
// the account's version.
export const useDraftAutosave = (
  store: QuizDraftStore,
  initial: QuizDraft,
  delayMs: number = DEFAULT_AUTOSAVE_DELAY_MS,
): AutosavedDraft => {
  const auth = useContext(AuthSessionContext);
  const refreshSession = auth?.refresh;
  const accountId =
    auth?.session.status === "signed-in" ? auth.session.account.id : undefined;
  const [draft, setDraft] = useState(initial);
  const [status, setStatus] = useState<DraftSaveStatus>("saved");
  const [error, setError] = useState<DraftStoreError>();
  const [reviewProblems, setReviewProblems] = useState(NO_PROBLEMS);
  const draftRef = useRef(initial);
  const revisionRef = useRef(initial.revision);
  const statusRef = useRef<DraftSaveStatus>("saved");
  const ownRevisionRef = useRef<number | undefined>(undefined);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const savingRef = useRef<Promise<boolean> | undefined>(undefined);
  const savingDraftRef = useRef<QuizDraft | undefined>(undefined);

  const changeStatus = useCallback(
    (next: DraftSaveStatus, cause?: DraftStoreError) => {
      statusRef.current = next;
      setStatus(next);
      setError(cause);
    },
    [],
  );

  const saveNow = useCallback(async (): Promise<boolean> => {
    clearTimeout(timerRef.current);

    if (savingRef.current) await savingRef.current;

    // Read after the wait: a save in flight may have changed the status.
    const current: DraftSaveStatus = statusRef.current;

    if (current === "saved") return true;
    if (current === "conflict") return false;

    const saving = (async () => {
      const toSave = draftRef.current;

      changeStatus("saving");
      savingDraftRef.current = toSave;
      ownRevisionRef.current = revisionRef.current + 1;

      const result = await store.save(
        { ...toSave, revision: revisionRef.current },
        revisionRef.current,
      );

      savingDraftRef.current = undefined;
      ownRevisionRef.current = undefined;

      if (!result.ok) {
        changeStatus(
          result.error === "conflict" ? "conflict" : "failed",
          result.error,
        );
        sendPosthogOnce(toSave.id, "editor_failed", {
          action: "save",
          reason: result.error,
        });

        return false;
      }

      sendPosthogOnce(toSave.id, "editor_draft_saved", { place: "device" });

      // Another tab saved or removed the draft while this save was on its
      // way: the conflict stays until the draft is reloaded.
      if (statusRef.current === "conflict") {
        return false;
      }

      const hasNewerEdits = draftRef.current !== toSave;

      revisionRef.current = result.revision;
      draftRef.current = { ...draftRef.current, revision: result.revision };
      setDraft(draftRef.current);
      onSavedRef.current();

      if (hasNewerEdits) {
        // Edited while saving: the newer edits go in the next save.
        changeStatus("unsaved");
        timerRef.current = setTimeout(() => void saveNowRef.current(), delayMs);

        return false;
      }

      dropUnsavedEdit(toSave.id);
      changeStatus("saved");

      return true;
    })();

    savingRef.current = saving;

    try {
      return await saving;
    } finally {
      savingRef.current = undefined;
    }
  }, [changeStatus, delayMs, store]);

  const saveNowRef = useRef(saveNow);

  saveNowRef.current = saveNow;

  const {
    status: accountStatus,
    saved: onAccountSaved,
    retry: retryAccount,
    pause: pauseAccount,
    refresh: refreshAccount,
  } = useAccountAutosave(store, initial.id, {
    onConflict: () => {
      clearTimeout(timerRef.current);
      changeStatus("conflict", "account-conflict");
    },
  });
  const onSavedRef = useRef(onAccountSaved);

  onSavedRef.current = onAccountSaved;

  const apply = useCallback(
    (operation: DraftOperation) => {
      const next = operation(draftRef.current);

      if (next === draftRef.current || statusRef.current === "conflict") return;

      draftRef.current = next;
      setDraft(next);

      if (statusRef.current !== "saving") changeStatus("unsaved");

      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => void saveNow(), delayMs);
    },
    [changeStatus, delayMs, saveNow],
  );

  // Another tab's save of this draft or its removal is a conflict.
  useEffect(
    () =>
      store.subscribe((change) => {
        const isOwn =
          change.revision !== undefined &&
          (change.revision === ownRevisionRef.current ||
            change.revision === revisionRef.current);

        if (change.id === draftRef.current.id && !isOwn) {
          clearTimeout(timerRef.current);
          changeStatus("conflict", "conflict");
        }
      }),
    [changeStatus, store],
  );

  // An edit still waiting for its delay or for a save on its way, or one the
  // browser refused. A draft waiting for review has no edits: there a
  // withdrawal failed, not a save.
  const hasWaitingEdit = useCallback(
    () =>
      ["unsaved", "saving"].includes(statusRef.current) ||
      (statusRef.current === "failed" && draftRef.current.status === "draft"),
    [],
  );

  // Leaving the editor by a link to another page or another draft.
  useEffect(
    () => () => {
      if (hasWaitingEdit()) void saveNowRef.current();
    },
    [hasWaitingEdit],
  );

  // Reloading, closing or hiding the page. The save started here may not end:
  // it reads the stored draft before it writes, and a page that is going away
  // does not always get the answer. So the edit is also kept where writing
  // needs no answer, and is saved when the draft is next opened.
  useBeforePageLeave(() => {
    if (!hasWaitingEdit()) return;

    keepUnsavedEdit(
      { draft: draftRef.current, revision: revisionRef.current, accountId },
      savingDraftRef.current,
    );
    void saveNowRef.current();
  });

  // After another device's change, the draft in memory becomes the account's
  // version; after another tab's, the one stored in this browser.
  const reload = useCallback(async () => {
    const { id } = draftRef.current;
    let next: QuizDraft | undefined;

    if (statusRef.current === "conflict" && error === "account-conflict") {
      next = await store.pullFromAccount?.(id, true).catch(() => undefined);
    } else {
      const result = await store.load(id);

      next = result.ok ? result.draft : undefined;
    }

    if (!next) return false;

    clearTimeout(timerRef.current);
    draftRef.current = next;
    revisionRef.current = next.revision;
    setDraft(next);
    changeStatus("saved");
    refreshAccount();

    return true;
  }, [changeStatus, error, refreshAccount, store]);

  // Sending for review and withdrawing. Sending flushes the pending save and
  // awaits it, then the store changes the status at the revision it saved;
  // a draft waiting for review has no edits to save, so withdrawing goes to
  // the store at once - and can be tried again after a failure. A failed
  // save or a refused change leaves the draft as it was. A review note is
  // shown until the next send: it stays through the send, and the draft that
  // comes back from a withdrawal is saved without it. When the API answers
  // that there is no session, the app reads its own again.
  const changeReview = useCallback(
    async (action: "requestReview" | "withdraw"): Promise<boolean> => {
      if (action === "requestReview") {
        setReviewProblems(NO_PROBLEMS);
        if (!(await saveNow())) return false;
      }

      // The send writes the copy itself; the account's state is read again
      // once it is done.
      pauseAccount();
      ownRevisionRef.current = revisionRef.current + 1;

      const result = await store[action](
        draftRef.current.id,
        revisionRef.current,
      );

      ownRevisionRef.current = undefined;
      refreshAccount();

      if (!result.ok) {
        sendPosthogEvent("editor_failed", {
          action: action === "requestReview" ? "send" : "withdraw",
          reason: result.error,
        });
        if (result.problems) setReviewProblems(result.problems);
        if (result.error === "signed-out") void refreshSession?.();

        // The API did not take the change: the draft is saved and stays as
        // it was, only the reason is kept for the status line.
        if (DRAFT_KEPT_ERRORS.includes(result.error))
          changeStatus(statusRef.current, result.error);
        else
          changeStatus(
            result.error === "conflict" || result.error === "account-conflict"
              ? "conflict"
              : "failed",
            result.error,
          );

        return false;
      }

      revisionRef.current = result.revision;
      draftRef.current = {
        ...draftRef.current,
        revision: result.revision,
        status: action === "requestReview" ? "in_review" : "draft",
      };
      sendPosthogEvent(
        action === "requestReview"
          ? "editor_quiz_sent"
          : "editor_quiz_withdrawn",
      );
      changeStatus("saved");

      const { review } = draftRef.current;

      if (action === "withdraw" && review?.note !== undefined) {
        draftRef.current = {
          ...draftRef.current,
          review: { ...review, note: undefined },
        };
        setDraft(draftRef.current);
        changeStatus("unsaved");

        return saveNow().then(() => true);
      }

      setDraft(draftRef.current);

      return true;
    },
    [
      changeStatus,
      pauseAccount,
      refreshAccount,
      refreshSession,
      saveNow,
      store,
    ],
  );

  const requestReview = useCallback(
    () => changeReview("requestReview"),
    [changeReview],
  );
  const withdraw = useCallback(() => changeReview("withdraw"), [changeReview]);

  // Replacing the published quiz the draft was read from with it. Like a
  // send: the pending save first, then the store at the revision it saved.
  // A refusal leaves the draft as it was and goes back to the caller, which
  // says why. Done, the draft waits for review - or is published, and is
  // read-only.
  const publishNewVersion = useCallback(
    async (reason: string): Promise<NewVersionResult> => {
      if (!store.publishNewVersion) return { ok: false, error: "remote" };
      if (!(await saveNow()))
        return {
          ok: false,
          error: statusRef.current === "conflict" ? "conflict" : "storage",
        };

      pauseAccount();
      ownRevisionRef.current = revisionRef.current + 1;

      const result = await store.publishNewVersion(
        draftRef.current.id,
        revisionRef.current,
        reason,
      );

      ownRevisionRef.current = undefined;
      refreshAccount();

      if (!result.ok) {
        sendPosthogEvent("editor_failed", {
          action: "publish",
          reason: result.error,
        });
        if (result.error === "signed-out") void refreshSession?.();

        return result;
      }

      const isPublished = PUBLISHED_PUBLICATION_STATUSES.includes(
        result.status,
      );

      sendPosthogEvent(isPublished ? "quiz_published" : "editor_quiz_sent");
      revisionRef.current = result.revision;
      draftRef.current = {
        ...draftRef.current,
        revision: result.revision,
        status: isPublished ? "approved" : "in_review",
      };
      setDraft(draftRef.current);
      changeStatus("saved");

      return result;
    },
    [
      changeStatus,
      pauseAccount,
      refreshAccount,
      refreshSession,
      saveNow,
      store,
    ],
  );

  return useMemo(
    () => ({
      draft,
      status,
      error,
      accountStatus,
      retryAccount,
      reviewProblems,
      apply,
      saveNow,
      reload,
      requestReview,
      withdraw,
      publishNewVersion,
      store,
    }),
    [
      publishNewVersion,
      accountStatus,
      retryAccount,
      apply,
      draft,
      error,
      reviewProblems,
      reload,
      requestReview,
      saveNow,
      status,
      store,
      withdraw,
    ],
  );
};
