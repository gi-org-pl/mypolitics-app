import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ACCOUNT_AUTOSAVE_DELAY_MS } from "@/constants/editor";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { readUnsavedEdit } from "@/services/draft-store/utils/unsaved-edit/readUnsavedEdit";
import { toDraftFingerprint } from "@/services/draft-store/utils/unsaved-edit/toDraftFingerprint";
import type {
  AccountSyncState,
  DraftReviewProblem,
  QuizDraftStore,
} from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { sendPosthogOnce } from "@/utils/analytics/sendPosthogOnce";
import { AuthSessionContext } from "@/utils/auth/authSessionContext";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { SessionWrapper } from "@/utils/vitest/auth/SessionWrapper";

import { useDraftAutosave } from "./useDraftAutosave";

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));

vi.mock("@/utils/analytics/sendPosthogOnce", () => ({
  sendPosthogOnce: vi.fn(),
}));

const retitle =
  (title: string) =>
  (draft: QuizDraft): QuizDraft => ({
    ...draft,
    copies: [{ key: "title", lang: "pl", value: title }],
  });

const setup = async () => {
  const store = createMemoryDraftStore();

  await store.create(createTestDraft());

  const hook = renderHook(() =>
    useDraftAutosave(store, createTestDraft(), 1000),
  );

  return { store, hook };
};

const storedTitle = async (
  store: ReturnType<typeof createMemoryDraftStore>,
) => {
  const loaded = await store.load(DRAFT_ID);

  return loaded.ok ? loaded.draft.copies[0]?.value : undefined;
};

describe("useDraftAutosave()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    localStorage.clear();
    vi.useRealTimers();
  });

  describe("given a draft just loaded", () => {
    it("is saved", async () => {
      const { hook } = await setup();

      expect(hook.result.current.status).toBe("saved");
    });
  });

  describe("when an operation changes the draft", () => {
    it("shows the change at once and saves it a second after the last change", async () => {
      const { store, hook } = await setup();

      act(() => hook.result.current.apply(retitle("A")));
      expect([
        hook.result.current.draft.copies[0].value,
        hook.result.current.status,
      ]).toEqual(["A", "unsaved"]);

      await act(async () => {
        await vi.advanceTimersByTimeAsync(500);
      });
      act(() => hook.result.current.apply(retitle("B")));
      await act(async () => {
        await vi.advanceTimersByTimeAsync(999);
      });
      expect(await storedTitle(store)).toBe("Jakie miasto chcesz?");

      await act(async () => {
        await vi.advanceTimersByTimeAsync(1);
      });
      expect([await storedTitle(store), hook.result.current.status]).toEqual([
        "B",
        "saved",
      ]);
    });
  });

  describe("when saving is asked for twice at once", () => {
    it("waits for the save on its way, and both report success", async () => {
      const { store, hook } = await setup();
      let results: boolean[] = [];

      act(() => hook.result.current.apply(retitle("Miasto dla ludzi")));
      await act(async () => {
        results = await Promise.all([
          hook.result.current.saveNow(),
          hook.result.current.saveNow(),
        ]);
      });

      expect(results).toEqual([true, true]);
      expect(await storedTitle(store)).toBe("Miasto dla ludzi");
    });
  });

  describe("when the editor is left with an edit still waiting", () => {
    it("saves it at once", async () => {
      const { store, hook } = await setup();

      act(() => hook.result.current.apply(retitle("Miasto dla ludzi")));
      hook.unmount();
      await act(() => vi.advanceTimersByTimeAsync(0));

      expect(await storedTitle(store)).toBe("Miasto dla ludzi");
    });
  });

  describe("when the page is reloaded with an edit still waiting", () => {
    it("saves it at once", async () => {
      const { store, hook } = await setup();

      act(() => hook.result.current.apply(retitle("Miasto dla ludzi")));
      await act(async () => {
        globalThis.dispatchEvent(new Event("beforeunload"));
        await vi.advanceTimersByTimeAsync(0);
      });

      expect(await storedTitle(store)).toBe("Miasto dla ludzi");
    });

    it("saves an edit made while a save is running right after it", async () => {
      const { store, hook } = await setup();

      act(() => hook.result.current.apply(retitle("A")));
      await act(async () => {
        void hook.result.current.saveNow();
        hook.result.current.apply(retitle("B"));
        globalThis.dispatchEvent(new Event("beforeunload"));
        await vi.advanceTimersByTimeAsync(0);
      });

      expect(await storedTitle(store)).toBe("B");
    });
  });

  describe("when the page goes away before the save ends", () => {
    it("has kept the edit, the revision it was made on and the account", async () => {
      const store = createMemoryDraftStore();
      const account = createAuthAccount();

      await store.create(createTestDraft());
      const hook = renderHook(
        () =>
          useDraftAutosave(
            { ...store, save: () => new Promise(() => undefined) },
            createTestDraft(),
          ),
        {
          wrapper: SessionWrapper(
            createSessionValue({ session: { status: "signed-in", account } }),
          ),
        },
      );

      act(() => hook.result.current.apply(retitle("A")));
      act(() => void globalThis.dispatchEvent(new Event("pagehide")));

      const kept = readUnsavedEdit(DRAFT_ID);

      expect(kept?.draft.copies[0].value).toBe("A");
      expect(kept).toMatchObject({ revision: 0, accountId: account.id });
    });

    it("has kept an edit made during a save with the version being saved", async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());
      const hook = renderHook(() =>
        useDraftAutosave(
          { ...store, save: () => new Promise(() => undefined) },
          createTestDraft(),
        ),
      );

      act(() => hook.result.current.apply(retitle("A")));
      act(() => void hook.result.current.saveNow());
      act(() => hook.result.current.apply(retitle("B")));
      act(() => void globalThis.dispatchEvent(new Event("pagehide")));

      const kept = readUnsavedEdit(DRAFT_ID);

      expect(kept?.draft.copies[0].value).toBe("B");
      expect(kept?.savingFingerprint).toBe(
        toDraftFingerprint(retitle("A")(createTestDraft())),
      );
    });
  });

  describe("when the page stays after all and the edit is saved", () => {
    it("forgets the edit it kept", async () => {
      const { store, hook } = await setup();

      act(() => hook.result.current.apply(retitle("A")));
      act(() => void globalThis.dispatchEvent(new Event("beforeunload")));
      expect(readUnsavedEdit(DRAFT_ID)).toBeDefined();

      await act(() => vi.advanceTimersByTimeAsync(0));

      expect(await storedTitle(store)).toBe("A");
      expect(readUnsavedEdit(DRAFT_ID)).toBeUndefined();
    });
  });

  describe("when the page is left with everything saved", () => {
    it("keeps nothing", async () => {
      await setup();

      act(() => void globalThis.dispatchEvent(new Event("pagehide")));

      expect(localStorage).toHaveLength(0);
    });
  });

  describe("when the editor is left with everything saved", () => {
    it("writes nothing", async () => {
      const { store, hook } = await setup();
      const save = vi.spyOn(store, "save");

      hook.unmount();
      await act(() => vi.advanceTimersByTimeAsync(1000));

      expect(save).not.toHaveBeenCalled();
    });
  });

  describe("when an operation changes nothing", () => {
    it("stays saved", async () => {
      const { hook } = await setup();

      act(() => hook.result.current.apply((draft) => draft));

      expect(hook.result.current.status).toBe("saved");
    });
  });

  describe("when saving is asked for at once", () => {
    it("saves without waiting and reports success", async () => {
      const { store, hook } = await setup();
      let saved = false;

      act(() => hook.result.current.apply(retitle("A")));
      await act(async () => {
        saved = await hook.result.current.saveNow();
      });

      expect([saved, await storedTitle(store)]).toEqual([true, "A"]);
    });

    it("reports success at once when nothing is waiting", async () => {
      const { hook } = await setup();

      expect(await hook.result.current.saveNow()).toBe(true);
    });
  });

  describe("when the draft is edited while a save is running", () => {
    it("saves the newer edit next", async () => {
      const { store, hook } = await setup();

      act(() => hook.result.current.apply(retitle("A")));
      await act(async () => {
        const saving = hook.result.current.saveNow();

        hook.result.current.apply(retitle("B"));
        await saving;
      });
      expect(hook.result.current.status).toBe("unsaved");

      await act(async () => {
        await vi.advanceTimersByTimeAsync(1000);
      });
      expect([await storedTitle(store), hook.result.current.status]).toEqual([
        "B",
        "saved",
      ]);
    });
  });

  describe("when another tab saves the draft", () => {
    it("is a conflict at once, and nothing more is saved", async () => {
      const { store, hook } = await setup();

      await act(async () => {
        await store.save(createTestDraft(), 0);
      });
      expect([hook.result.current.status, hook.result.current.error]).toEqual([
        "conflict",
        "conflict",
      ]);

      act(() => hook.result.current.apply(retitle("A")));
      await act(async () => {
        await vi.advanceTimersByTimeAsync(2000);
      });
      expect(await hook.result.current.saveNow()).toBe(false);
      expect(await storedTitle(store)).toBe("Jakie miasto chcesz?");
    });

    it("takes the stored draft on reload and saves again", async () => {
      const { store, hook } = await setup();

      await act(async () => {
        await store.save(
          {
            ...createTestDraft(),
            copies: [{ key: "title", lang: "pl", value: "Z" }],
          },
          0,
        );
      });
      await act(async () => {
        await hook.result.current.reload();
      });
      expect([
        hook.result.current.status,
        hook.result.current.draft.copies[0].value,
      ]).toEqual(["saved", "Z"]);

      act(() => hook.result.current.apply(retitle("C")));
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1000);
      });
      expect(await storedTitle(store)).toBe("C");
    });
  });

  describe("when the save meets a revision that moved on", () => {
    it("is a conflict", async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());

      const hook = renderHook(() =>
        useDraftAutosave(
          { ...store, subscribe: () => () => {} },
          createTestDraft(),
        ),
      );

      await store.save(createTestDraft(), 0);
      act(() => hook.result.current.apply(retitle("A")));
      await act(async () => {
        await hook.result.current.saveNow();
      });

      expect(hook.result.current.status).toBe("conflict");
    });
  });

  describe("when the store refuses the write", () => {
    it("has failed with the reason, and a retry saves", async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());

      let refuse = true;
      const flaky = {
        ...store,
        save: (...args: Parameters<typeof store.save>) =>
          refuse
            ? Promise.resolve({ ok: false as const, error: "storage" as const })
            : store.save(...args),
      };
      const hook = renderHook(() => useDraftAutosave(flaky, createTestDraft()));

      act(() => hook.result.current.apply(retitle("A")));
      await act(async () => {
        await hook.result.current.saveNow();
      });
      expect([hook.result.current.status, hook.result.current.error]).toEqual([
        "failed",
        "storage",
      ]);
      expect(sendPosthogOnce).toHaveBeenLastCalledWith(
        DRAFT_ID,
        "editor_failed",
        { action: "save", reason: "storage" },
      );

      refuse = false;
      await act(async () => {
        await hook.result.current.saveNow();
      });
      expect([hook.result.current.status, await storedTitle(store)]).toEqual([
        "saved",
        "A",
      ]);
    });
  });

  describe("when the editor is left after a save the store refused", () => {
    it("tries once more", async () => {
      const { store, hook } = await setup();
      vi.spyOn(store, "save").mockResolvedValueOnce({
        ok: false,
        error: "storage",
      });

      act(() => hook.result.current.apply(retitle("A")));
      await act(async () => {
        await hook.result.current.saveNow();
      });
      expect(hook.result.current.status).toBe("failed");
      hook.unmount();
      await act(() => vi.advanceTimersByTimeAsync(0));

      expect(await storedTitle(store)).toBe("A");
    });
  });

  describe("when the draft is reloaded but the store no longer has it", () => {
    it("keeps the draft in memory", async () => {
      const { store, hook } = await setup();

      act(() => hook.result.current.apply(retitle("A")));
      await act(async () => {
        await store.remove(DRAFT_ID);
        await hook.result.current.reload();
      });

      expect(hook.result.current.draft.copies[0].value).toBe("A");
    });
  });

  describe("when another tab removes the draft while a save is on its way", () => {
    it("stays a conflict, and the page still asks before it is left", async () => {
      const { store, hook } = await setup();
      let saved = true;

      act(() => hook.result.current.apply(retitle("A")));
      await act(async () => {
        const saving = hook.result.current.saveNow();

        await store.remove(DRAFT_ID);
        saved = await saving;
      });

      expect([saved, hook.result.current.status]).toEqual([false, "conflict"]);
    });
  });

  describe("after a save", () => {
    it("gives the draft the stored revision, so review can be asked with it", async () => {
      const { store, hook } = await setup();

      act(() => hook.result.current.apply(retitle("A")));
      await act(async () => {
        await hook.result.current.saveNow();
      });

      const { revision } = hook.result.current.draft;

      expect(revision).toBe(1);
      expect(await store.requestReview(DRAFT_ID, revision)).toEqual({
        ok: true,
        revision: 2,
      });
    });
  });

  describe("when the draft is sent for review", () => {
    const storedDraft = async (
      store: ReturnType<typeof createMemoryDraftStore>,
    ) => {
      const loaded = await store.load(DRAFT_ID);

      return loaded.ok ? loaded.draft : undefined;
    };

    it("saves the pending edit first, then waits for review at that revision", async () => {
      const { store, hook } = await setup();

      act(() => hook.result.current.apply(retitle("A")));
      let sent = false;
      await act(async () => {
        sent = await hook.result.current.requestReview();
      });

      const stored = await storedDraft(store);
      expect(sent).toBe(true);
      expect(sendPosthogOnce).toHaveBeenLastCalledWith(
        DRAFT_ID,
        "editor_draft_saved",
        { place: "device" },
      );
      expect(sendPosthogEvent).toHaveBeenLastCalledWith("editor_quiz_sent");
      expect(hook.result.current.draft.status).toBe("in_review");
      expect(hook.result.current.status).toBe("saved");
      expect([stored?.status, stored?.copies[0]?.value]).toEqual([
        "in_review",
        "A",
      ]);
      expect(hook.result.current.draft.revision).toBe(stored?.revision);
    });

    it("keeps the review note through the send and drops it once withdrawn", async () => {
      const store = createMemoryDraftStore();
      const noted: QuizDraft = {
        ...createTestDraft(),
        review: { note: "Popraw pytanie 2" },
      };

      await store.create(noted);
      const hook = renderHook(() => useDraftAutosave(store, noted));

      await act(async () => {
        await hook.result.current.requestReview();
      });
      expect((await storedDraft(store))?.review?.note).toBe("Popraw pytanie 2");

      await act(async () => {
        await hook.result.current.withdraw();
      });

      const stored = await storedDraft(store);
      expect(hook.result.current.draft.review?.note).toBeUndefined();
      expect([stored?.status, stored?.review?.note]).toEqual([
        "draft",
        undefined,
      ]);
      expect(hook.result.current.status).toBe("saved");
    });

    it("can retry a withdrawal that failed, without saving the locked draft", async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());
      let refuse = true;
      const save = vi.fn(store.save);
      const flaky = {
        ...store,
        save,
        withdraw: (...args: Parameters<typeof store.withdraw>) =>
          refuse
            ? Promise.resolve({ ok: false as const, error: "storage" as const })
            : store.withdraw(...args),
      };
      const hook = renderHook(() => useDraftAutosave(flaky, createTestDraft()));

      await act(async () => {
        await hook.result.current.requestReview();
      });
      await act(async () => {
        await hook.result.current.withdraw();
      });
      expect(hook.result.current.status).toBe("failed");

      refuse = false;
      let withdrawn = false;
      await act(async () => {
        withdrawn = await hook.result.current.withdraw();
      });

      expect(withdrawn).toBe(true);
      expect(sendPosthogEvent).toHaveBeenLastCalledWith(
        "editor_quiz_withdrawn",
      );
      expect(save).not.toHaveBeenCalled();
      expect([
        hook.result.current.draft.status,
        hook.result.current.status,
      ]).toEqual(["draft", "saved"]);
    });

    it("saves nothing of the locked draft when left after a withdrawal that failed", async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());
      const save = vi.fn(store.save);
      const refusing = {
        ...store,
        save,
        withdraw: () =>
          Promise.resolve({ ok: false as const, error: "storage" as const }),
      };
      const hook = renderHook(() =>
        useDraftAutosave(refusing, createTestDraft()),
      );

      await act(async () => {
        await hook.result.current.requestReview();
      });
      await act(async () => {
        await hook.result.current.withdraw();
      });
      expect(hook.result.current.status).toBe("failed");
      hook.unmount();

      expect(save).not.toHaveBeenCalled();
    });

    it("keeps the review note when the store refuses the send", async () => {
      const store = createMemoryDraftStore();
      const noted: QuizDraft = {
        ...createTestDraft(),
        review: { note: "Popraw pytanie 2" },
      };

      await store.create(noted);
      const refusing = {
        ...store,
        requestReview: () =>
          Promise.resolve({ ok: false as const, error: "storage" as const }),
      };
      const hook = renderHook(() => useDraftAutosave(refusing, noted));

      let sent = true;
      await act(async () => {
        sent = await hook.result.current.requestReview();
      });

      expect(sent).toBe(false);
      expect(hook.result.current.draft.review?.note).toBe("Popraw pytanie 2");
      expect(hook.result.current.status).toBe("failed");
    });

    it("can be withdrawn back to a draft", async () => {
      const { store, hook } = await setup();

      await act(async () => {
        await hook.result.current.requestReview();
      });
      let withdrawn = false;
      await act(async () => {
        withdrawn = await hook.result.current.withdraw();
      });

      expect(withdrawn).toBe(true);
      expect(hook.result.current.draft.status).toBe("draft");
      expect((await storedDraft(store))?.status).toBe("draft");
    });

    it("stays a draft when the pending save fails", async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());
      const refusing = {
        ...store,
        save: () =>
          Promise.resolve({ ok: false as const, error: "storage" as const }),
      };
      const hook = renderHook(() =>
        useDraftAutosave(refusing, createTestDraft()),
      );

      act(() => hook.result.current.apply(retitle("A")));
      let sent = true;
      await act(async () => {
        sent = await hook.result.current.requestReview();
      });

      expect(sent).toBe(false);
      expect(hook.result.current.draft.status).toBe("draft");
      expect((await storedDraft(store))?.status).toBe("draft");
    });

    it("is a conflict when another tab saved first", async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());
      const hook = renderHook(() =>
        useDraftAutosave(
          { ...store, subscribe: () => () => {} },
          createTestDraft(),
        ),
      );

      await store.save(createTestDraft(), 0);
      let sent = true;
      await act(async () => {
        sent = await hook.result.current.requestReview();
      });

      expect(sent).toBe(false);
      expect(hook.result.current.status).toBe("conflict");
      expect(hook.result.current.draft.status).toBe("draft");
    });

    it("is a conflict when another device changed the account's copy", async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());
      const refusing = {
        ...store,
        requestReview: () =>
          Promise.resolve({
            ok: false as const,
            error: "account-conflict" as const,
          }),
      };
      const hook = renderHook(() =>
        useDraftAutosave(refusing, createTestDraft()),
      );

      await act(async () => {
        await hook.result.current.requestReview();
      });

      expect([hook.result.current.status, hook.result.current.error]).toEqual([
        "conflict",
        "account-conflict",
      ]);
      expect(hook.result.current.draft.status).toBe("draft");
    });

    it("has failed when the store refuses the change", async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());
      const refusing = {
        ...store,
        requestReview: () =>
          Promise.resolve({ ok: false as const, error: "in-review" as const }),
      };
      const hook = renderHook(() =>
        useDraftAutosave(refusing, createTestDraft()),
      );

      await act(async () => {
        await hook.result.current.requestReview();
      });

      expect([hook.result.current.status, hook.result.current.error]).toEqual([
        "failed",
        "in-review",
      ]);
    });
  });

  describe("publishNewVersion()", () => {
    const withVersion = (
      store: ReturnType<typeof createMemoryDraftStore>,
      status: "approved" | "in_review",
    ) => ({
      ...store,
      publishNewVersion: vi.fn(async (id: string, revision: number) => {
        const result = await store.requestReview(id, revision);

        return result.ok
          ? { ...result, surveyId: "v2", status }
          : { ok: false as const, error: result.error };
      }),
    });

    it.each([
      ["approved", "approved", "quiz_published"],
      ["in_review", "in_review", "editor_quiz_sent"],
    ] as const)(
      "saves first, then gives a version %s the draft status %s",
      async (status, expected, event) => {
        const store = createMemoryDraftStore();

        await store.create(createTestDraft());
        const versioned = withVersion(store, status);
        const hook = renderHook(() =>
          useDraftAutosave(versioned, createTestDraft()),
        );

        act(() => {
          hook.result.current.apply(retitle("Nowa wersja"));
        });

        let result: Awaited<
          ReturnType<typeof hook.result.current.publishNewVersion>
        > = { ok: false, error: "remote" };
        await act(async () => {
          result = await hook.result.current.publishNewVersion("Powód");
        });

        expect(result).toMatchObject({ ok: true, surveyId: "v2", status });
        expect(versioned.publishNewVersion).toHaveBeenCalledWith(
          DRAFT_ID,
          1,
          "Powód",
        );
        expect(await storedTitle(store)).toBe("Nowa wersja");
        expect(sendPosthogEvent).toHaveBeenLastCalledWith(event);
        expect(hook.result.current.draft.status).toBe(expected);
        expect(hook.result.current.status).toBe("saved");
      },
    );

    it("gives the refusal back and leaves the draft as it was", async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());
      const refusing = {
        ...store,
        publishNewVersion: async () => ({
          ok: false as const,
          error: "source-changed" as const,
        }),
      };
      const hook = renderHook(() =>
        useDraftAutosave(refusing, createTestDraft()),
      );

      let result: unknown;
      await act(async () => {
        result = await hook.result.current.publishNewVersion("Powód");
      });

      expect(result).toEqual({ ok: false, error: "source-changed" });
      expect(sendPosthogEvent).toHaveBeenLastCalledWith("editor_failed", {
        action: "publish",
        reason: "source-changed",
      });
      expect(hook.result.current.draft.status).toBe("draft");
    });

    it("refuses with a store that cannot make versions", async () => {
      const { hook } = await setup();

      let result: unknown;
      await act(async () => {
        result = await hook.result.current.publishNewVersion("Powód");
      });

      expect(result).toEqual({ ok: false, error: "remote" });
    });

    it("refuses when the pending save fails", async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());
      const failing = {
        ...store,
        save: async () => ({ ok: false as const, error: "storage" as const }),
        publishNewVersion: vi.fn(),
      };
      const hook = renderHook(() =>
        useDraftAutosave(failing, createTestDraft()),
      );

      act(() => {
        hook.result.current.apply(retitle("Nowa wersja"));
      });

      let result: unknown;
      await act(async () => {
        result = await hook.result.current.publishNewVersion("Powód");
      });

      expect(result).toEqual({ ok: false, error: "storage" });
      expect(failing.publishNewVersion).not.toHaveBeenCalled();
    });
  });

  describe("when the API answers that the session has ended", () => {
    const refuse = async () => ({
      ok: false as const,
      error: "signed-out" as const,
    });

    it.each(["requestReview", "withdraw", "publishNewVersion"] as const)(
      "reads the session again after %s",
      async (action) => {
        const store = createMemoryDraftStore();
        const session = createSessionValue();

        await store.create(createTestDraft());
        const refusing = { ...store, [action]: refuse };
        const hook = renderHook(
          () => useDraftAutosave(refusing, createTestDraft()),
          { wrapper: SessionWrapper(session) },
        );

        await act(async () => {
          await hook.result.current[action]("Powód");
        });

        expect(session.refresh).toHaveBeenCalledOnce();
      },
    );
  });

  describe("when the API does not take a send or a withdrawal", () => {
    const refuseWith = (
      store: ReturnType<typeof createMemoryDraftStore>,
      action: "requestReview" | "withdraw",
      error: "remote" | "unsupported-language" | "signed-out",
    ) => ({
      ...store,
      [action]: () => Promise.resolve({ ok: false as const, error }),
    });

    it.each(["remote", "unsupported-language", "signed-out"] as const)(
      "keeps the draft saved and gives %s as the reason for a send",
      async (error) => {
        const store = createMemoryDraftStore();

        await store.create(createTestDraft());
        const hook = renderHook(() =>
          useDraftAutosave(
            refuseWith(store, "requestReview", error),
            createTestDraft(),
          ),
        );

        let sent = true;
        await act(async () => {
          sent = await hook.result.current.requestReview();
        });

        expect(sent).toBe(false);
        expect(sendPosthogEvent).toHaveBeenLastCalledWith("editor_failed", {
          action: "send",
          reason: error,
        });
        expect([
          hook.result.current.status,
          hook.result.current.error,
          hook.result.current.draft.status,
        ]).toEqual(["saved", error, "draft"]);
      },
    );

    it("keeps the draft saved and waiting when a withdrawal is not taken", async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());
      const hook = renderHook(() =>
        useDraftAutosave(
          {
            ...store,
            withdraw: refuseWith(store, "withdraw", "remote").withdraw,
          },
          createTestDraft(),
        ),
      );

      await act(async () => {
        await hook.result.current.requestReview();
      });
      let withdrawn = true;
      await act(async () => {
        withdrawn = await hook.result.current.withdraw();
      });

      expect(withdrawn).toBe(false);
      expect([
        hook.result.current.status,
        hook.result.current.error,
        hook.result.current.draft.status,
      ]).toEqual(["saved", "remote", "in_review"]);
    });
  });

  describe("when the API finds the sent quiz incomplete", () => {
    const problems: DraftReviewProblem[] = [
      {
        code: "missing_translation",
        entity: "question",
        entityId: "q1",
        field: "text",
      },
    ];

    it("keeps the draft and the problems until the next send", async () => {
      const store = createMemoryDraftStore();
      await store.create(createTestDraft());
      const requestReview = vi
        .fn<QuizDraftStore["requestReview"]>()
        .mockResolvedValueOnce({ ok: false, error: "not-ready", problems })
        .mockImplementation(store.requestReview);
      const hook = renderHook(() =>
        useDraftAutosave({ ...store, requestReview }, createTestDraft()),
      );

      await act(async () => {
        await hook.result.current.requestReview();
      });

      expect([
        hook.result.current.status,
        hook.result.current.error,
        hook.result.current.draft.status,
        hook.result.current.reviewProblems,
      ]).toEqual(["saved", "not-ready", "draft", problems]);

      await act(async () => {
        await hook.result.current.requestReview();
      });

      expect(hook.result.current.reviewProblems).toEqual([]);
    });
  });

  describe("given a creator's draft kept on the account", () => {
    const asCreator = ({ children }: { children: ReactNode }) => (
      <AuthSessionContext
        value={createSessionValue({
          session: { status: "signed-in", account: createAuthAccount() },
        })}
      >
        {children}
      </AuthSessionContext>
    );

    const setupAccount = async (sync: AccountSyncState = "saved") => {
      const local = createMemoryDraftStore();
      await local.create(createTestDraft());
      const syncToAccount = vi
        .fn<NonNullable<QuizDraftStore["syncToAccount"]>>()
        .mockResolvedValue(sync);
      const pulled = {
        ...createTestDraft(),
        revision: 1, // the stored revision after the first edit
        copies: [{ key: "title", lang: "pl", value: "Z konta" }],
      };
      const pullFromAccount = vi
        .fn<NonNullable<QuizDraftStore["pullFromAccount"]>>()
        .mockResolvedValue(pulled);
      const store: QuizDraftStore = {
        ...local,
        syncToAccount,
        readAccountSync: async () => "saved",
        pullFromAccount,
      };
      const hook = renderHook(
        () => useDraftAutosave(store, createTestDraft(), 1000),
        { wrapper: asCreator },
      );

      await act(async () => {
        await vi.advanceTimersByTimeAsync(0);
      });

      return { hook, syncToAccount, pullFromAccount, pulled };
    };

    it("saves each change to the account after the browser", async () => {
      const { hook, syncToAccount } = await setupAccount();

      act(() => hook.result.current.apply(retitle("A")));
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1000);
      });
      expect(hook.result.current.accountStatus).toBe("pending");

      await act(async () => {
        await vi.advanceTimersByTimeAsync(ACCOUNT_AUTOSAVE_DELAY_MS);
      });

      expect(syncToAccount).toHaveBeenCalledWith(DRAFT_ID);
      expect(hook.result.current.accountStatus).toBe("saved");
    });

    it("stops with a conflict when another device changed the copy, and reloads the account's version", async () => {
      const { hook, pullFromAccount, pulled, syncToAccount } =
        await setupAccount("conflict");

      act(() => hook.result.current.apply(retitle("A")));
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1000 + ACCOUNT_AUTOSAVE_DELAY_MS);
      });

      expect([hook.result.current.status, hook.result.current.error]).toEqual([
        "conflict",
        "account-conflict",
      ]);

      act(() => hook.result.current.apply(retitle("B")));
      expect(hook.result.current.draft.copies[0].value).toBe("A");

      let loaded = false;
      await act(async () => {
        loaded = await hook.result.current.reload();
      });

      expect(pullFromAccount).toHaveBeenCalledWith(DRAFT_ID, true);
      expect(loaded).toBe(true);
      expect([hook.result.current.status, hook.result.current.draft]).toEqual([
        "saved",
        pulled,
      ]);

      // The next edit reaches the account again.
      syncToAccount.mockResolvedValue("saved");
      act(() => hook.result.current.apply(retitle("C")));
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1000 + ACCOUNT_AUTOSAVE_DELAY_MS);
      });

      expect(syncToAccount).toHaveBeenCalledTimes(2);
      expect(hook.result.current.accountStatus).toBe("saved");
    });
  });
});
