import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { DEFAULT_AUTOSAVE_DELAY_MS } from "@/constants/editor";
import type { DraftStoreError, QuizDraftStore } from "@/types/draft-store";
import type {
  DraftOperation,
  DraftSaveStatus,
  EditorDraftValue,
} from "@/types/editor";
import type { QuizDraft } from "@/types/quiz-draft";

// The draft in memory and its saving: every change is saved `delayMs` after
// the last one, against the revision last stored, so a save after another
// tab's save is a conflict, never an overwrite. Another tab's save is also
// noticed as it happens. A conflict stops saving until the draft is reloaded.
export const useDraftAutosave = (
  store: QuizDraftStore,
  initial: QuizDraft,
  delayMs: number = DEFAULT_AUTOSAVE_DELAY_MS,
): EditorDraftValue => {
  const [draft, setDraft] = useState(initial);
  const [status, setStatus] = useState<DraftSaveStatus>("saved");
  const [error, setError] = useState<DraftStoreError>();
  const draftRef = useRef(initial);
  const revisionRef = useRef(initial.revision);
  const statusRef = useRef<DraftSaveStatus>("saved");
  const ownRevisionRef = useRef<number | undefined>(undefined);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const savingRef = useRef<Promise<boolean> | undefined>(undefined);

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
      ownRevisionRef.current = revisionRef.current + 1;

      const result = await store.save(
        { ...toSave, revision: revisionRef.current },
        revisionRef.current,
      );

      ownRevisionRef.current = undefined;

      if (!result.ok) {
        changeStatus(
          result.error === "conflict" ? "conflict" : "failed",
          result.error,
        );

        return false;
      }

      // Another tab saved or removed the draft while this save was on its
      // way: the conflict stays until the draft is reloaded.
      if (statusRef.current === "conflict") {
        return false;
      }

      const hasNewerEdits = draftRef.current !== toSave;

      revisionRef.current = result.revision;
      draftRef.current = { ...draftRef.current, revision: result.revision };
      setDraft(draftRef.current);

      if (hasNewerEdits) {
        // Edited while saving: the newer edits go in the next save.
        changeStatus("unsaved");
        timerRef.current = setTimeout(() => void saveNowRef.current(), delayMs);

        return false;
      }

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

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const reload = useCallback(async () => {
    const result = await store.load(draftRef.current.id);

    if (!result.ok) return;

    clearTimeout(timerRef.current);
    draftRef.current = result.draft;
    revisionRef.current = result.draft.revision;
    setDraft(result.draft);
    changeStatus("saved");
  }, [changeStatus, store]);

  // Sending for review and withdrawing: the pending save is flushed and
  // awaited, then the store changes the status at the revision it saved. A
  // failed save or a refused change leaves the draft as it was. A review note
  // is shown until the next send, so sending takes it out first - and puts it
  // back in memory when the send fails, for the next save to keep.
  const changeReview = useCallback(
    async (action: "requestReview" | "withdraw"): Promise<boolean> => {
      const current = draftRef.current;
      const keepNote = () => {
        if (current.review?.note === undefined) return;
        draftRef.current = { ...draftRef.current, review: current.review };
        setDraft(draftRef.current);
      };

      if (action === "requestReview" && current.review?.note !== undefined) {
        draftRef.current = {
          ...current,
          review: { ...current.review, note: undefined },
        };
        setDraft(draftRef.current);
        changeStatus("unsaved");
      }

      if (!(await saveNow())) {
        keepNote();

        return false;
      }

      ownRevisionRef.current = revisionRef.current + 1;

      const result = await store[action](
        draftRef.current.id,
        revisionRef.current,
      );

      ownRevisionRef.current = undefined;

      if (!result.ok) {
        changeStatus(
          result.error === "conflict" ? "conflict" : "failed",
          result.error,
        );

        keepNote();

        return false;
      }

      revisionRef.current = result.revision;
      draftRef.current = {
        ...draftRef.current,
        revision: result.revision,
        status: action === "requestReview" ? "in_review" : "draft",
      };
      setDraft(draftRef.current);

      return true;
    },
    [changeStatus, saveNow, store],
  );

  const requestReview = useCallback(
    () => changeReview("requestReview"),
    [changeReview],
  );
  const withdraw = useCallback(() => changeReview("withdraw"), [changeReview]);

  return useMemo(
    () => ({
      draft,
      status,
      error,
      apply,
      saveNow,
      reload,
      requestReview,
      withdraw,
      store,
    }),
    [
      apply,
      draft,
      error,
      reload,
      requestReview,
      saveNow,
      status,
      store,
      withdraw,
    ],
  );
};
