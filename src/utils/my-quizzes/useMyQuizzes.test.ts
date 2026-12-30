import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AuthSession } from "@/types/auth";
import type {
  DraftChangeListener,
  DraftSummary,
  QuizDraftStore,
} from "@/types/draft-store";
import type { OwnedQuiz } from "@/types/my-quizzes";

import { DRAFT_SUMMARY, OWNED_QUIZ } from "./myQuizzes.fixtures";
import { useMyQuizzes } from "./useMyQuizzes";

const SIGNED_IN: AuthSession = {
  status: "signed-in",
  account: { id: "u1", name: "Ala" } as never,
};
const SIGNED_OUT: AuthSession = { status: "signed-out" };

const createStore = (summaries: DraftSummary[] = [DRAFT_SUMMARY]) => {
  const listeners = new Set<DraftChangeListener>();
  let current = summaries;

  return {
    list: vi.fn<QuizDraftStore["list"]>(async () => current),
    subscribe: vi.fn((listener: DraftChangeListener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }),
    // Another tab saved a draft.
    change: (next: DraftSummary[]) => {
      current = next;
      for (const listener of listeners) listener({ id: "x", revision: 1 });
    },
    listeners,
  };
};

const render = (
  store: ReturnType<typeof createStore>,
  session: AuthSession,
  loadOwned: () => Promise<OwnedQuiz[] | null> = async () => [OWNED_QUIZ],
) =>
  renderHook(({ current }) => useMyQuizzes(store, current, loadOwned), {
    initialProps: { current: session },
  });

describe("useMyQuizzes()", () => {
  describe("while the drafts are being read", () => {
    it("is loading", () => {
      const { result } = render(createStore(), { status: "unknown" });

      expect(result.current.isLoading).toBe(true);
      expect(result.current.account).toBe("loading");
    });
  });

  describe("given a signed-out person", () => {
    it("shows the drafts of this browser and asks the account nothing", async () => {
      const loadOwned = vi.fn(async () => [OWNED_QUIZ]);
      const { result } = render(createStore(), SIGNED_OUT, loadOwned);

      await waitFor(() => expect(result.current.isLoading).toBe(false));

      expect(result.current.quizzes.map(({ id }) => id)).toEqual(["d1"]);
      expect(result.current.account).toBe("signed-out");
      expect(loadOwned).not.toHaveBeenCalled();
    });
  });

  describe("given a signed-in person", () => {
    it("shows the drafts and the account's quizzes together", async () => {
      const { result } = render(createStore(), SIGNED_IN);

      await waitFor(() => expect(result.current.account).toBe("ready"));

      expect(
        result.current.quizzes.map(({ id, source }) => [id, source]),
      ).toEqual([
        ["d1", "device"],
        ["a1", "account"],
      ]);
    });

    it("keeps a published quiz its newer version replaced, as an older version", async () => {
      const { result } = render(createStore(), SIGNED_IN, async () => [
        OWNED_QUIZ,
        { ...OWNED_QUIZ, id: "a0", status: "NEWER_VERSION_PUBLISHED" },
      ]);

      await waitFor(() => expect(result.current.account).toBe("ready"));

      expect(
        result.current.quizzes.map(({ id, status }) => [id, status]),
      ).toEqual([
        ["d1", "draft"],
        ["a1", "in-review"],
        ["a0", "replaced"],
      ]);
    });

    it("tells a draft read from a published quiz as its next version", async () => {
      const { result } = render(
        createStore([
          {
            ...DRAFT_SUMMARY,
            id: "a1",
            source: { surveyId: "a1", importedAt: "2026-12-05T10:00:00.000Z" },
          },
        ]),
        SIGNED_IN,
        async () => [{ ...OWNED_QUIZ, status: "PUBLISHED" }],
      );

      await waitFor(() => expect(result.current.account).toBe("ready"));

      expect(
        result.current.quizzes.map(({ version }) => version),
      ).toMatchObject([
        { id: "device-a1", previousVersionId: "a1" },
        { id: "a1" },
      ]);
    });

    it("asks the account once when the page passes a new loader on every render", async () => {
      const loadOwned = vi.fn(async () => [OWNED_QUIZ]);
      const store = createStore();
      const { result, rerender } = renderHook(() =>
        useMyQuizzes(store, SIGNED_IN, () => loadOwned()),
      );

      await waitFor(() => expect(result.current.account).toBe("ready"));
      rerender();
      rerender();

      expect(loadOwned).toHaveBeenCalledTimes(1);
    });

    it("treats a session the API does not know as signed out", async () => {
      const { result } = render(createStore(), SIGNED_IN, async () => null);

      await waitFor(() => expect(result.current.account).toBe("signed-out"));
    });

    it("keeps the drafts when the account fails, and asks again on retry", async () => {
      const loadOwned = vi
        .fn<() => Promise<OwnedQuiz[] | null>>()
        .mockRejectedValueOnce(new Error("down"))
        .mockResolvedValueOnce([OWNED_QUIZ]);
      const { result } = render(createStore(), SIGNED_IN, loadOwned);

      await waitFor(() => expect(result.current.account).toBe("failed"));
      expect(result.current.quizzes.map(({ id }) => id)).toEqual(["d1"]);

      act(() => result.current.retry());

      await waitFor(() => expect(result.current.account).toBe("ready"));
      expect(loadOwned).toHaveBeenCalledTimes(2);
    });

    it("forgets the account's quizzes after signing out", async () => {
      const store = createStore();
      const { result, rerender } = render(store, SIGNED_IN);

      await waitFor(() => expect(result.current.account).toBe("ready"));
      rerender({ current: SIGNED_OUT });

      await waitFor(() => expect(result.current.account).toBe("signed-out"));
      expect(result.current.quizzes.map(({ id }) => id)).toEqual(["d1"]);
    });

    it("drops an answer that arrives after the session changed", async () => {
      let answer: (owned: OwnedQuiz[]) => void = () => undefined;
      const loadOwned = () =>
        new Promise<OwnedQuiz[]>((resolve) => {
          answer = resolve;
        });
      const { result, rerender } = render(createStore(), SIGNED_IN, loadOwned);

      rerender({ current: SIGNED_OUT });
      await act(async () => answer([OWNED_QUIZ]));

      expect(result.current.account).toBe("signed-out");
    });

    it("drops a failure that arrives after the session changed", async () => {
      let fail: (error: Error) => void = () => undefined;
      const loadOwned = () =>
        new Promise<OwnedQuiz[]>((_, reject) => {
          fail = reject;
        });
      const { result, rerender } = render(createStore(), SIGNED_IN, loadOwned);

      rerender({ current: SIGNED_OUT });
      await act(async () => fail(new Error("late")));

      expect(result.current.account).toBe("signed-out");
    });
  });

  describe("given a draft saved in another tab", () => {
    it("reads the drafts again", async () => {
      const store = createStore();
      const { result } = render(store, SIGNED_OUT);

      await waitFor(() => expect(result.current.isLoading).toBe(false));
      await act(async () =>
        store.change([DRAFT_SUMMARY, { ...DRAFT_SUMMARY, id: "d2" }]),
      );

      expect(result.current.quizzes.map(({ id }) => id)).toEqual(["d1", "d2"]);
    });
  });

  describe("given a copy whose status changed on the API", () => {
    const APPROVED: DraftSummary = { ...DRAFT_SUMMARY, status: "approved" };

    it("shows the drafts at once and their new status when it comes", async () => {
      const store = createStore();
      const { result } = render(store, SIGNED_OUT);

      await waitFor(() => expect(result.current.isLoading).toBe(false));
      const [before] = result.current.quizzes;

      act(() => store.list.mock.calls[0][0]?.([APPROVED]));

      expect(before.status).toBe("draft");
      expect(result.current.quizzes).toMatchObject([{ id: "d1" }]);
      expect(result.current.quizzes[0].status).not.toBe("draft");
    });
  });

  describe("given a store the browser refuses", () => {
    it("shows no drafts instead of loading for ever", async () => {
      const store = createStore();
      store.list.mockRejectedValueOnce(new Error("blocked"));
      const { result } = render(store, SIGNED_OUT);

      await waitFor(() => expect(result.current.isLoading).toBe(false));
      expect(result.current.quizzes).toEqual([]);
    });
  });

  describe("when the page closes", () => {
    it("stops listening to the store and drops late answers", async () => {
      let answer: (summaries: DraftSummary[]) => void = () => undefined;
      let fail: (error: Error) => void = () => undefined;
      const store = createStore();
      store.list
        .mockImplementationOnce(
          () =>
            new Promise((resolve) => {
              answer = resolve;
            }),
        )
        .mockImplementationOnce(
          () =>
            new Promise((_, reject) => {
              fail = reject;
            }),
        );
      const { unmount } = render(store, SIGNED_OUT);

      await act(async () => store.change([]));
      unmount();
      await act(async () => {
        answer([DRAFT_SUMMARY]);
        fail(new Error("late"));
      });

      expect(store.listeners.size).toBe(0);
    });
  });

  describe("given a draft whose copy is on the account", () => {
    const copyOf = (surveyId: string): DraftSummary => ({
      ...DRAFT_SUMMARY,
      publication: { surveyId, isPublic: false, status: "in_review" },
    });

    it("lists the quiz once, as the draft", async () => {
      const { result } = render(
        createStore([copyOf(OWNED_QUIZ.id)]),
        SIGNED_IN,
      );

      await waitFor(() => expect(result.current.account).toBe("ready"));

      expect(result.current.quizzes.map(({ id }) => id)).toEqual(["d1"]);
    });

    it("does not list the copy as a quiz of its own when the account answers first", async () => {
      let answer: (summaries: DraftSummary[]) => void = () => undefined;
      const store = createStore();
      store.list.mockReturnValueOnce(
        new Promise((resolve) => {
          answer = resolve;
        }),
      );
      const { result } = render(store, SIGNED_IN);

      await waitFor(() => expect(result.current.account).toBe("ready"));
      expect(result.current.isLoading).toBe(true);
      expect(result.current.quizzes).toEqual([]);

      await act(async () => answer([copyOf(OWNED_QUIZ.id)]));

      expect(result.current.quizzes.map(({ id }) => id)).toEqual(["d1"]);
    });

    it("gives the draft of a published quiz the quiz and its address, once the account has answered", async () => {
      let answer: (owned: OwnedQuiz[]) => void = () => undefined;
      const { result } = render(
        createStore([
          {
            ...DRAFT_SUMMARY,
            status: "approved",
            publication: {
              surveyId: OWNED_QUIZ.id,
              isPublic: true,
              status: "approved",
            },
          },
        ]),
        SIGNED_IN,
        () =>
          new Promise((resolve) => {
            answer = resolve;
          }),
      );

      await waitFor(() => expect(result.current.isLoading).toBe(false));
      expect(result.current.quizzes[0]).not.toHaveProperty("publishedId");

      await act(async () =>
        answer([
          {
            ...OWNED_QUIZ,
            status: "PUBLISHED",
            isPublic: true,
            slugs: ["woda"],
          },
        ]),
      );

      expect(result.current.quizzes).toMatchObject([
        {
          id: "d1",
          source: "device",
          status: "published",
          publishedId: OWNED_QUIZ.id,
          address: "woda",
        },
      ]);
    });

    it("lists the other quizzes of the account as before", async () => {
      const { result } = render(createStore([copyOf("another")]), SIGNED_IN);

      await waitFor(() => expect(result.current.account).toBe("ready"));

      expect(result.current.quizzes.map(({ id }) => id)).toEqual(["d1", "a1"]);
    });

    it("lists the quiz again once its draft is gone", async () => {
      const store = createStore([copyOf(OWNED_QUIZ.id)]);
      const { result } = render(store, SIGNED_IN);

      await waitFor(() => expect(result.current.account).toBe("ready"));
      await act(async () => store.change([]));

      expect(result.current.quizzes.map(({ id }) => id)).toEqual(["a1"]);
    });
  });

  describe("when the account is read again", () => {
    const SECOND = { ...OWNED_QUIZ, id: "a2" };
    const idsOf = (quizzes: { id: string }[]) => quizzes.map(({ id }) => id);

    it("lists a draft saved to the account meanwhile once", async () => {
      const loadOwned = vi
        .fn<() => Promise<OwnedQuiz[]>>()
        .mockResolvedValueOnce([])
        .mockResolvedValueOnce([OWNED_QUIZ]);
      const store = createStore();
      const { result } = render(store, SIGNED_IN, loadOwned);

      await waitFor(() => expect(result.current.account).toBe("ready"));
      // The store tells nothing when a draft gets its copy on the account.
      store.list.mockResolvedValue([
        {
          ...DRAFT_SUMMARY,
          publication: {
            surveyId: OWNED_QUIZ.id,
            isPublic: false,
            status: "draft",
          },
        },
      ]);
      act(() => result.current.retry());
      await waitFor(() => expect(result.current.account).toBe("ready"));

      expect(idsOf(result.current.quizzes)).toEqual(["d1"]);
    });

    it("keeps the account's quizzes while it is read, without the deleted one", async () => {
      const loadOwned = vi
        .fn<() => Promise<OwnedQuiz[]>>()
        .mockResolvedValueOnce([OWNED_QUIZ, SECOND])
        .mockReturnValueOnce(new Promise(() => undefined));
      const { result } = render(createStore(), SIGNED_IN, loadOwned);

      await waitFor(() => expect(result.current.account).toBe("ready"));
      act(() => result.current.retry("a2"));

      expect(result.current.account).toBe("loading");
      expect(idsOf(result.current.quizzes)).toEqual(["d1", "a1"]);
    });

    it("keeps them when it fails", async () => {
      const loadOwned = vi
        .fn<() => Promise<OwnedQuiz[]>>()
        .mockResolvedValueOnce([OWNED_QUIZ])
        .mockRejectedValueOnce(new Error("down"));
      const { result } = render(createStore(), SIGNED_IN, loadOwned);

      await waitFor(() => expect(result.current.account).toBe("ready"));
      act(() => result.current.retry());
      await waitFor(() => expect(result.current.account).toBe("failed"));

      expect(idsOf(result.current.quizzes)).toEqual(["d1", "a1"]);
    });

    it("does not list the copy of a draft just deleted", async () => {
      const loadOwned = vi
        .fn<() => Promise<OwnedQuiz[]>>()
        .mockResolvedValueOnce([OWNED_QUIZ, SECOND])
        .mockRejectedValueOnce(new Error("down"));
      const store = createStore([
        {
          ...DRAFT_SUMMARY,
          publication: {
            surveyId: OWNED_QUIZ.id,
            isPublic: false,
            status: "draft",
          },
        },
      ]);
      const { result } = render(store, SIGNED_IN, loadOwned);

      await waitFor(() => expect(result.current.account).toBe("ready"));
      await act(async () => {
        store.change([]);
        result.current.retry();
      });
      await waitFor(() => expect(result.current.account).toBe("failed"));

      expect(idsOf(result.current.quizzes)).toEqual(["a2"]);
    });
  });
});
