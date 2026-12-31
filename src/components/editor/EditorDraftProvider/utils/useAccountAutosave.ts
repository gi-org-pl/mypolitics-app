import { useCallback, useEffect, useRef, useState } from "react";

import {
  ACCOUNT_AUTOSAVE_DELAY_MS,
  ACCOUNT_AUTOSAVE_MAX_WAIT_MS,
  ACCOUNT_RETRY_DELAYS_MS,
} from "@/constants/editor";
import type { AccountSyncState, QuizDraftStore } from "@/types/draft-store";
import { sendPosthogOnce } from "@/utils/analytics/sendPosthogOnce";
import { useIsSignedIn } from "@/utils/auth/useIsSignedIn";

interface AccountAutosaveOptions {
  onConflict: () => void; // another device changed the copy, and this one has changes
  delayMs?: number;
}

export interface AccountAutosave {
  status: AccountSyncState;
  saved: () => void; // the draft was saved in the browser
  retry: () => void; // tries again after a refusal
  pause: () => void; // a send is about to write the copy itself
  refresh: () => void; // reads where the copy stands, after a send
}

// Keeps the account's copy of the open draft up to date for a signed-in
// person: every save in the browser is followed by a save to the account
// `delayMs` after the last one, and never more than
// ACCOUNT_AUTOSAVE_MAX_WAIT_MS after the first one waiting. A draft the
// account lacks changes of when it opens is saved at once. No answer: tried
// again later, longer after each try, and at once when the browser is back
// online. A refusal stops the saving until `retry`, so the same refusal is
// not asked for on every edit. A draft the account does not keep stays "off"
// while it is asked again. Leaving the editor saves what is still waiting.
// The store does the saving: it goes on when the editor is gone.
export const useAccountAutosave = (
  store: QuizDraftStore,
  draftId: string,
  { onConflict, delayMs = ACCOUNT_AUTOSAVE_DELAY_MS }: AccountAutosaveOptions,
): AccountAutosave => {
  const isSignedIn = useIsSignedIn();
  const isEnabled = isSignedIn && store.syncToAccount !== undefined;
  const [status, setStatus] = useState<AccountSyncState>("off");
  const statusRef = useRef<AccountSyncState>("off");
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const waitingSinceRef = useRef<number | undefined>(undefined);
  const attemptRef = useRef(0);
  const isRunningRef = useRef(false);
  const isAgainRef = useRef(false);
  const isMountedRef = useRef(true);
  const isKeptOffRef = useRef(false); // the last save was not kept
  const onConflictRef = useRef(onConflict);

  onConflictRef.current = onConflict;

  const change = useCallback((next: AccountSyncState) => {
    statusRef.current = next;
    if (next !== "pending") isKeptOffRef.current = next === "off";
    if (isMountedRef.current)
      setStatus(next === "pending" && isKeptOffRef.current ? "off" : next);
  }, []);

  const runRef = useRef<() => Promise<void>>(async () => undefined);

  const run = useCallback(async () => {
    clearTimeout(timerRef.current);
    timerRef.current = undefined;
    waitingSinceRef.current = undefined;

    if (!isEnabled || !store.syncToAccount) return;
    if (isRunningRef.current) {
      isAgainRef.current = true;
      return;
    }

    isRunningRef.current = true;
    change("pending");

    const result = await store.syncToAccount(draftId);

    isRunningRef.current = false;

    if (result === "saved")
      sendPosthogOnce(draftId, "editor_draft_saved", { place: "account" });
    else if (result !== "off" && result !== "pending")
      sendPosthogOnce(draftId, "editor_failed", {
        action: "account-save",
        reason: result,
      });

    if (result === "conflict") {
      isAgainRef.current = false;
      change("conflict");
      if (isMountedRef.current) onConflictRef.current();
      return;
    }
    // Saved in the browser again while this save was on its way.
    if (isAgainRef.current) {
      isAgainRef.current = false;
      void runRef.current();
      return;
    }

    change(result);

    if (result !== "offline") {
      attemptRef.current = 0;
      return;
    }
    if (!isMountedRef.current) return;

    const wait =
      ACCOUNT_RETRY_DELAYS_MS[
        Math.min(attemptRef.current, ACCOUNT_RETRY_DELAYS_MS.length - 1)
      ];

    attemptRef.current += 1;
    timerRef.current = setTimeout(() => void runRef.current(), wait);
  }, [change, draftId, isEnabled, store]);

  runRef.current = run;

  const saved = useCallback(() => {
    if (
      !isEnabled ||
      statusRef.current === "failed" ||
      statusRef.current === "conflict"
    )
      return;

    const now = Date.now();

    waitingSinceRef.current ??= now;
    change("pending");
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(
      () => void runRef.current(),
      Math.max(
        0,
        Math.min(
          delayMs,
          waitingSinceRef.current + ACCOUNT_AUTOSAVE_MAX_WAIT_MS - now,
        ),
      ),
    );
  }, [change, delayMs, isEnabled]);

  const refresh = useCallback(() => {
    if (!isEnabled || !store.readAccountSync) {
      change("off");
      return;
    }

    // Read again after a conflict, the copy is the account's version: the
    // conflict is over, and the next edit is saved again.
    if (statusRef.current === "conflict") change("off");

    void store.readAccountSync(draftId).then(
      (next) => {
        isKeptOffRef.current = false;
        change(next);
        if (next === "pending") void runRef.current();
      },
      () => change("off"),
    );
  }, [change, draftId, isEnabled, store]);

  const pause = useCallback(() => {
    clearTimeout(timerRef.current);
    timerRef.current = undefined;
    waitingSinceRef.current = undefined;
  }, []);

  // Where the copy stands when the editor opens, and again once a person
  // has signed in.
  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    const onOnline = () => {
      if (statusRef.current === "offline") void runRef.current();
    };

    window.addEventListener("online", onOnline);

    return () => window.removeEventListener("online", onOnline);
  }, []);

  useEffect(() => {
    isMountedRef.current = true;

    return () => {
      isMountedRef.current = false;

      const isWaiting = timerRef.current !== undefined;

      clearTimeout(timerRef.current);
      if (isWaiting && statusRef.current === "pending") void runRef.current();
    };
  }, []);

  const retry = useCallback(() => {
    attemptRef.current = 0;
    change("pending");
    void runRef.current();
  }, [change]);

  return { status, saved, retry, pause, refresh };
};
