import { renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { keepUnsavedEdit } from "@/services/draft-store/utils/unsaved-edit/keepUnsavedEdit";
import type { AuthSession } from "@/types/auth";
import type { QuizDraftStore } from "@/types/draft-store";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { SessionWrapper } from "@/utils/vitest/auth/SessionWrapper";

import { useDraftLoad } from "./useDraftLoad";

const editedTitle = "Miasto dla ludzi";

const keepEdit = (accountId?: string) =>
  keepUnsavedEdit({
    draft: {
      ...createTestDraft(),
      copies: [{ key: "title", lang: "pl", value: editedTitle }],
    },
    revision: 0,
    accountId,
  });

describe("useDraftLoad", () => {
  afterEach(() => {
    localStorage.clear();
  });

  describe("given an edit not saved when the page was left", () => {
    it("is ready with the edit, and asks the account only after it is saved", async () => {
      const store = createMemoryDraftStore();
      await store.create(createTestDraft());
      const pullFromAccount = vi.fn(async (id: string) => {
        const stored = await store.load(id);

        expect(stored.ok && stored.draft.revision).toBe(1);

        return undefined;
      });

      const synced = { ...store, pullFromAccount };

      keepEdit();
      const { result } = renderHook(() => useDraftLoad(synced, DRAFT_ID));

      await waitFor(() => expect(result.current.status).toBe("ready"));
      expect(
        result.current.status === "ready" &&
          result.current.draft.copies[0].value,
      ).toBe(editedTitle);
      expect(pullFromAccount).toHaveBeenCalledOnce();
    });

    it("waits until it is known who is signed in", async () => {
      const store = createMemoryDraftStore();
      await store.create(createTestDraft());
      const load = vi.fn(store.load);
      const waiting = { ...store, load };
      const signedIn: AuthSession = {
        status: "signed-in",
        account: { ...createAuthAccount(), id: "another" },
      };
      let session: AuthSession = { status: "unknown" };

      keepEdit("one");
      const { result, rerender } = renderHook(
        () => useDraftLoad(waiting, DRAFT_ID),
        {
          wrapper: ({ children }) =>
            SessionWrapper(createSessionValue({ session }))({ children }),
        },
      );

      expect(result.current.status).toBe("loading");
      expect(load).not.toHaveBeenCalled();

      session = signedIn;
      rerender();

      await waitFor(() => expect(result.current.status).toBe("ready"));
      expect(
        result.current.status === "ready" &&
          result.current.draft.copies[0].value,
      ).toBe("Jakie miasto chcesz?");
    });
  });

  describe("given a draft in the store", () => {
    it("is loading, then ready with the draft", async () => {
      const store = createMemoryDraftStore();
      await store.create(createTestDraft());

      const { result } = renderHook(() => useDraftLoad(store, DRAFT_ID));

      expect(result.current.status).toBe("loading");
      await waitFor(() => expect(result.current.status).toBe("ready"));
      expect(result.current.status === "ready" && result.current.draft.id).toBe(
        DRAFT_ID,
      );
    });
  });

  describe("given a draft another device changed on the account", () => {
    it("is ready with the account's version", async () => {
      const store = createMemoryDraftStore();
      await store.create(createTestDraft());
      const pulled = { ...createTestDraft(), revision: 1 };

      const { result } = renderHook(() =>
        useDraftLoad(
          { ...store, pullFromAccount: async () => pulled },
          DRAFT_ID,
        ),
      );

      await waitFor(() => expect(result.current.status).toBe("ready"));
      expect(result.current.status === "ready" && result.current.draft).toBe(
        pulled,
      );
    });

    it("is ready with the stored draft when the account has nothing newer or cannot be read", async () => {
      const store = createMemoryDraftStore();
      await store.create(createTestDraft());

      for (const pullFromAccount of [
        async () => undefined,
        () => Promise.reject(new Error("offline")),
      ]) {
        const { result } = renderHook(() =>
          useDraftLoad({ ...store, pullFromAccount }, DRAFT_ID),
        );

        await waitFor(() => expect(result.current.status).toBe("ready"));
        expect(
          result.current.status === "ready" && result.current.draft.revision,
        ).toBe(0);
      }
    });
  });

  describe("given no draft with that id", () => {
    it("is not found", async () => {
      const { result } = renderHook(() =>
        useDraftLoad(createMemoryDraftStore(), "missing"),
      );

      await waitFor(() => expect(result.current.status).toBe("not-found"));
    });
  });

  describe("given a stored draft this app cannot read", () => {
    it("is unreadable", async () => {
      const store: QuizDraftStore = {
        ...createMemoryDraftStore(),
        load: async () => ({ ok: false, error: "unreadable" }),
      };
      const { result } = renderHook(() => useDraftLoad(store, DRAFT_ID));

      await waitFor(() => expect(result.current.status).toBe("unreadable"));
    });
  });

  describe("given a store that fails", () => {
    it("is unreadable", async () => {
      const store: QuizDraftStore = {
        ...createMemoryDraftStore(),
        load: () => Promise.reject(new Error("blocked")),
      };
      const { result } = renderHook(() => useDraftLoad(store, DRAFT_ID));

      await waitFor(() => expect(result.current.status).toBe("unreadable"));
    });
  });

  describe("when the draft id changes", () => {
    it("loads again and drops the earlier answer", async () => {
      const store = createMemoryDraftStore();
      await store.create(createTestDraft());
      const { result, rerender } = renderHook(
        ({ id }) => useDraftLoad(store, id),
        { initialProps: { id: "missing" } },
      );

      rerender({ id: DRAFT_ID });

      expect(result.current.status).toBe("loading");
      await waitFor(() => expect(result.current.status).toBe("ready"));
    });

    it("ignores an answer that arrives after the change", async () => {
      let answer: () => void = () => undefined;
      const base = createMemoryDraftStore();
      await base.create(createTestDraft());
      const store: QuizDraftStore = {
        ...base,
        load: (id) =>
          id === "slow"
            ? new Promise((resolve) => {
                answer = () => resolve({ ok: false, error: "not-found" });
              })
            : base.load(id),
      };
      const { result, rerender } = renderHook(
        ({ id }) => useDraftLoad(store, id),
        { initialProps: { id: "slow" } },
      );

      rerender({ id: DRAFT_ID });
      await waitFor(() => expect(result.current.status).toBe("ready"));
      answer();
      await Promise.resolve();

      expect(result.current.status).toBe("ready");
    });
  });

  describe("given a store that fails after the id changed", () => {
    it("ignores the failure", async () => {
      let fail: () => void = () => undefined;
      const base = createMemoryDraftStore();
      await base.create(createTestDraft());
      const store: QuizDraftStore = {
        ...base,
        load: (id) =>
          id === "slow"
            ? new Promise((_, reject) => {
                fail = () => reject(new Error("late"));
              })
            : base.load(id),
      };
      const { result, rerender } = renderHook(
        ({ id }) => useDraftLoad(store, id),
        { initialProps: { id: "slow" } },
      );

      rerender({ id: DRAFT_ID });
      await waitFor(() => expect(result.current.status).toBe("ready"));
      fail();
      await Promise.resolve();

      expect(result.current.status).toBe("ready");
    });
  });
});
