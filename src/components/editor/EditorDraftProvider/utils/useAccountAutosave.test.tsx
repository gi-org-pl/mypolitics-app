import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  ACCOUNT_AUTOSAVE_DELAY_MS,
  ACCOUNT_AUTOSAVE_MAX_WAIT_MS,
  ACCOUNT_RETRY_DELAYS_MS,
} from "@/constants/editor";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { AccountSyncState, QuizDraftStore } from "@/types/draft-store";
import { sendPosthogOnce } from "@/utils/analytics/sendPosthogOnce";
import { AuthSessionContext } from "@/utils/auth/authSessionContext";
import { DRAFT_ID } from "@/utils/quiz-draft/quizDraft.fixtures";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";

import { useAccountAutosave } from "./useAccountAutosave";

vi.mock("@/utils/analytics/sendPosthogOnce", () => ({
  sendPosthogOnce: vi.fn(),
}));

const createStore = (initial: AccountSyncState = "saved") => {
  const syncToAccount = vi
    .fn<NonNullable<QuizDraftStore["syncToAccount"]>>()
    .mockResolvedValue("saved");
  const readAccountSync = vi
    .fn<NonNullable<QuizDraftStore["readAccountSync"]>>()
    .mockResolvedValue(initial);

  return {
    store: { ...createMemoryDraftStore(), syncToAccount, readAccountSync },
    syncToAccount,
    readAccountSync,
  };
};

const signedInAs =
  (account = createAuthAccount()) =>
  ({ children }: { children: ReactNode }) => (
    <AuthSessionContext
      value={createSessionValue({ session: { status: "signed-in", account } })}
    >
      {children}
    </AuthSessionContext>
  );

const asCreator = signedInAs();
const asAdmin = signedInAs(
  createAuthAccount({ roles: ["ADMIN"], signedInWith: "google" }),
);
const signedOut = ({ children }: { children: ReactNode }) => <>{children}</>;

const render = (
  store: QuizDraftStore,
  onConflict = vi.fn(),
  wrapper = asCreator,
) =>
  renderHook(() => useAccountAutosave(store, DRAFT_ID, { onConflict }), {
    wrapper,
  });

const advance = (ms: number) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });

describe("useAccountAutosave()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.mocked(sendPosthogOnce).mockClear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("given nobody signed in", () => {
    it("is off and keeps nothing on the account", async () => {
      const { store, syncToAccount, readAccountSync } = createStore();
      const hook = render(store, vi.fn(), signedOut);

      await advance(0);
      act(() => hook.result.current.saved());
      await advance(ACCOUNT_AUTOSAVE_DELAY_MS);

      expect(hook.result.current.status).toBe("off");
      expect(readAccountSync).not.toHaveBeenCalled();
      expect(syncToAccount).not.toHaveBeenCalled();
    });
  });

  describe("given an admin session", () => {
    it("keeps the draft on the account too", async () => {
      const { store, syncToAccount } = createStore();
      const hook = render(store, vi.fn(), asAdmin);
      await advance(0);

      act(() => hook.result.current.saved());
      await advance(ACCOUNT_AUTOSAVE_DELAY_MS);

      expect(syncToAccount).toHaveBeenCalledTimes(1);
      expect(hook.result.current.status).toBe("saved");
      expect(sendPosthogOnce).toHaveBeenCalledExactlyOnceWith(
        DRAFT_ID,
        "editor_draft_saved",
        { place: "account" },
      );
    });
  });

  describe("given a draft the account does not keep", () => {
    it("asks again after each edit, and stays off meanwhile", async () => {
      const { store, syncToAccount } = createStore("pending");
      syncToAccount.mockResolvedValue("off");
      const hook = render(store, vi.fn(), asAdmin);
      await advance(0);
      expect(hook.result.current.status).toBe("off");
      expect(sendPosthogOnce).not.toHaveBeenCalled();

      act(() => hook.result.current.saved());
      expect(hook.result.current.status).toBe("off");

      syncToAccount.mockResolvedValue("saved");
      await advance(ACCOUNT_AUTOSAVE_DELAY_MS);

      expect(syncToAccount).toHaveBeenCalledTimes(2);
      expect(hook.result.current.status).toBe("saved");
    });
  });

  describe("given a creator's draft", () => {
    it("says where the copy stands when the editor opens", async () => {
      const { store, syncToAccount } = createStore("saved");
      const hook = render(store);

      await advance(0);

      expect(hook.result.current.status).toBe("saved");
      expect(syncToAccount).not.toHaveBeenCalled();
    });

    it("saves at once a draft whose changes the account lacks", async () => {
      const { store, syncToAccount } = createStore("pending");
      const hook = render(store);

      await advance(0);

      expect(syncToAccount).toHaveBeenCalledWith(DRAFT_ID);
      expect(hook.result.current.status).toBe("saved");
    });
  });

  describe("when the draft is saved in the browser", () => {
    it("saves it to the account a while after the last save", async () => {
      const { store, syncToAccount } = createStore();
      const hook = render(store);
      await advance(0);

      act(() => hook.result.current.saved());
      expect(hook.result.current.status).toBe("pending");
      await advance(ACCOUNT_AUTOSAVE_DELAY_MS - 1);
      act(() => hook.result.current.saved());
      await advance(ACCOUNT_AUTOSAVE_DELAY_MS - 1);
      expect(syncToAccount).not.toHaveBeenCalled();

      await advance(1);

      expect(syncToAccount).toHaveBeenCalledTimes(1);
      expect(hook.result.current.status).toBe("saved");
    });

    it("never holds the account back longer than the longest wait", async () => {
      const { store, syncToAccount } = createStore();
      const hook = render(store);
      await advance(0);

      for (
        let elapsed = 0;
        elapsed < ACCOUNT_AUTOSAVE_MAX_WAIT_MS;
        elapsed += ACCOUNT_AUTOSAVE_DELAY_MS - 1
      ) {
        act(() => hook.result.current.saved());
        await advance(ACCOUNT_AUTOSAVE_DELAY_MS - 1);
      }

      expect(syncToAccount).toHaveBeenCalledTimes(1);
    });

    it("saves once more when the browser saved again during a save", async () => {
      const { store, syncToAccount } = createStore();
      let finish: (state: AccountSyncState) => void = () => undefined;
      syncToAccount.mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            finish = resolve;
          }),
      );
      const hook = render(store);
      await advance(0);

      act(() => hook.result.current.saved());
      await advance(ACCOUNT_AUTOSAVE_DELAY_MS);
      act(() => hook.result.current.saved());
      await advance(ACCOUNT_AUTOSAVE_DELAY_MS);
      expect(syncToAccount).toHaveBeenCalledTimes(1);

      await act(async () => finish("saved"));
      await advance(0);

      expect(syncToAccount).toHaveBeenCalledTimes(2);
      expect(hook.result.current.status).toBe("saved");
    });
  });

  describe("given an API that does not answer", () => {
    it("is offline and tries again later, longer each time", async () => {
      const { store, syncToAccount } = createStore();
      syncToAccount.mockResolvedValue("offline");
      const hook = render(store);
      await advance(0);

      act(() => hook.result.current.saved());
      await advance(ACCOUNT_AUTOSAVE_DELAY_MS);
      expect(hook.result.current.status).toBe("offline");
      expect(sendPosthogOnce).toHaveBeenCalledExactlyOnceWith(
        DRAFT_ID,
        "editor_failed",
        { action: "account-save", reason: "offline" },
      );

      await advance(ACCOUNT_RETRY_DELAYS_MS[0]);
      expect(syncToAccount).toHaveBeenCalledTimes(2);

      await advance(ACCOUNT_RETRY_DELAYS_MS[0]);
      expect(syncToAccount).toHaveBeenCalledTimes(2);
      await advance(ACCOUNT_RETRY_DELAYS_MS[1] - ACCOUNT_RETRY_DELAYS_MS[0]);
      expect(syncToAccount).toHaveBeenCalledTimes(3);
    });

    it("tries again at once when the browser is back online", async () => {
      const { store, syncToAccount } = createStore();
      syncToAccount.mockResolvedValueOnce("offline");
      const hook = render(store);
      await advance(0);
      act(() => hook.result.current.saved());
      await advance(ACCOUNT_AUTOSAVE_DELAY_MS);

      await act(async () => {
        window.dispatchEvent(new Event("online"));
      });
      await advance(0);

      expect(syncToAccount).toHaveBeenCalledTimes(2);
      expect(hook.result.current.status).toBe("saved");
    });
  });

  describe("given a refusal", () => {
    it("stops saving until the retry", async () => {
      const { store, syncToAccount } = createStore();
      syncToAccount.mockResolvedValueOnce("failed");
      const hook = render(store);
      await advance(0);
      act(() => hook.result.current.saved());
      await advance(ACCOUNT_AUTOSAVE_DELAY_MS);
      expect(hook.result.current.status).toBe("failed");

      act(() => hook.result.current.saved());
      await advance(ACCOUNT_AUTOSAVE_DELAY_MS);
      expect(syncToAccount).toHaveBeenCalledTimes(1);

      act(() => hook.result.current.retry());
      await advance(0);

      expect(syncToAccount).toHaveBeenCalledTimes(2);
      expect(hook.result.current.status).toBe("saved");
    });
  });

  describe("given a copy another device changed", () => {
    it("tells the editor and saves no more", async () => {
      const { store, syncToAccount } = createStore();
      syncToAccount.mockResolvedValue("conflict");
      const onConflict = vi.fn();
      const hook = render(store, onConflict);
      await advance(0);

      act(() => hook.result.current.saved());
      await advance(ACCOUNT_AUTOSAVE_DELAY_MS);
      act(() => hook.result.current.saved());
      await advance(ACCOUNT_AUTOSAVE_DELAY_MS);

      expect(onConflict).toHaveBeenCalledTimes(1);
      expect(syncToAccount).toHaveBeenCalledTimes(1);
      expect(hook.result.current.status).toBe("conflict");
    });

    it("saves again once the account's version is loaded", async () => {
      const { store, syncToAccount } = createStore();
      syncToAccount.mockResolvedValueOnce("conflict");
      const hook = render(store);
      await advance(0);
      act(() => hook.result.current.saved());
      await advance(ACCOUNT_AUTOSAVE_DELAY_MS);
      expect(hook.result.current.status).toBe("conflict");

      act(() => hook.result.current.refresh());
      await advance(0);
      expect(hook.result.current.status).toBe("saved");

      act(() => hook.result.current.saved());
      await advance(ACCOUNT_AUTOSAVE_DELAY_MS);

      expect(syncToAccount).toHaveBeenCalledTimes(2);
    });
  });

  describe("when a send is on its way", () => {
    it("drops the waiting save and reads the copy again afterwards", async () => {
      const { store, syncToAccount, readAccountSync } = createStore();
      const hook = render(store);
      await advance(0);

      act(() => hook.result.current.saved());
      act(() => hook.result.current.pause());
      await advance(ACCOUNT_AUTOSAVE_DELAY_MS);
      expect(syncToAccount).not.toHaveBeenCalled();

      readAccountSync.mockResolvedValue("off");
      act(() => hook.result.current.refresh());
      await advance(0);

      expect(hook.result.current.status).toBe("off");
    });
  });

  describe("when the editor closes with a save waiting", () => {
    it("saves it at once", async () => {
      const { store, syncToAccount } = createStore();
      const hook = render(store);
      await advance(0);

      act(() => hook.result.current.saved());
      hook.unmount();
      await advance(0);

      expect(syncToAccount).toHaveBeenCalledTimes(1);
    });
  });
});
