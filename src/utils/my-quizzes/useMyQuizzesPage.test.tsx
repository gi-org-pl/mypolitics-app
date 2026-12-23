import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { importAccountDraft } from "@/services/draft-store/utils/account-sync/importAccountDraft";
import { importNewVersion } from "@/services/draft-store/utils/api-import/importNewVersion";
import { importSurveyFromApi } from "@/services/draft-store/utils/api-import/importSurveyFromApi";
import { listOwnedQuizzes } from "@/services/owner-quizzes/client/listOwnedQuizzes";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { SessionWrapper } from "@/utils/vitest/auth/SessionWrapper";

import { loadMyQuizPreview } from "./loadMyQuizPreview";
import { createMyQuiz, OWNED_QUIZ } from "./myQuizzes.fixtures";
import { useMyQuizzesPage } from "./useMyQuizzesPage";

vi.mock("@/services/owner-quizzes/client/listOwnedQuizzes", () => ({
  listOwnedQuizzes: vi.fn(),
}));
vi.mock("@/services/draft-store/utils/api-import/importSurveyFromApi", () => ({
  importSurveyFromApi: vi.fn(),
}));
vi.mock("@/services/draft-store/utils/account-sync/importAccountDraft", () => ({
  importAccountDraft: vi.fn(),
}));
vi.mock("@/services/draft-store/utils/api-import/importNewVersion", () => ({
  importNewVersion: vi.fn(),
}));
vi.mock("./loadMyQuizPreview", () => ({ loadMyQuizPreview: vi.fn() }));

const SIGNED_IN = createSessionValue({
  session: { status: "signed-in", account: { id: "u1" } as never },
});

const render = (store = createMemoryDraftStore()) =>
  renderHook(() => useMyQuizzesPage(store), {
    wrapper: SessionWrapper(SIGNED_IN),
  });

describe("useMyQuizzesPage()", () => {
  beforeEach(() => {
    vi.mocked(SIGNED_IN.refresh).mockClear();
    vi.mocked(listOwnedQuizzes).mockClear().mockResolvedValue([OWNED_QUIZ]);
  });

  describe("given a signed-in author", () => {
    it("lists the account's quizzes in the language of the page", async () => {
      const { result } = render();

      await waitFor(() => expect(result.current.state.account).toBe("ready"));
      expect(listOwnedQuizzes).toHaveBeenCalledWith(expect.anything(), "pl");
      expect(result.current.state.quizzes.map(({ id }) => id)).toEqual([
        OWNED_QUIZ.id,
      ]);
      expect(SIGNED_IN.refresh).not.toHaveBeenCalled();
    });
  });

  describe("given a session that has ended", () => {
    it("reads the session again, once", async () => {
      vi.mocked(listOwnedQuizzes).mockResolvedValue(null);
      const { result } = render();

      await waitFor(() =>
        expect(result.current.state.account).toBe("signed-out"),
      );
      expect(SIGNED_IN.refresh).toHaveBeenCalledOnce();
      expect(listOwnedQuizzes).toHaveBeenCalledOnce();
    });
  });

  describe("when a card asks for its preview", () => {
    it("reads it from the store and the API in the language of the page", async () => {
      const store = createMemoryDraftStore();
      const quiz = createMyQuiz();
      const { result } = render(store);

      await result.current.loadPreview(quiz);

      expect(loadMyQuizPreview).toHaveBeenCalledWith(quiz, {
        store,
        language: "pl",
      });
    });
  });

  describe("when a quiz of the account is copied to this browser", () => {
    it("gives the new draft's id", async () => {
      const draft = createTestDraft();
      vi.mocked(importSurveyFromApi).mockResolvedValueOnce({ ok: true, draft });
      const store = createMemoryDraftStore();
      const { result } = render(store);

      expect(await result.current.copyToDevice("a1")).toBe(draft.id);
      expect(importSurveyFromApi).toHaveBeenCalledWith("a1", store);
    });

    it("gives nothing when the copy fails", async () => {
      vi.mocked(importSurveyFromApi).mockResolvedValueOnce({
        ok: false,
        error: "failed",
      });
      const { result } = render();

      expect(await result.current.copyToDevice("a1")).toBeUndefined();
    });
  });

  describe.each([
    ["DRAFT", "Popraw"],
    ["BACK_FOR_FIXES", "Popraw pytania"],
  ] as const)(
    "when a quiz of the account in %s is opened here",
    (status, note) => {
      it("keeps it as the draft of that quiz, with its note", async () => {
        vi.mocked(listOwnedQuizzes).mockResolvedValue([
          { ...OWNED_QUIZ, status, reviewNote: note },
        ]);
        vi.mocked(importAccountDraft).mockResolvedValueOnce("a1");
        const store = createMemoryDraftStore();
        const { result } = render(store);

        await waitFor(() => expect(result.current.state.account).toBe("ready"));

        expect(await result.current.copyToDevice("a1")).toBe("a1");
        expect(importAccountDraft).toHaveBeenCalledWith(
          expect.objectContaining({ id: "a1", reviewNote: note }),
          store,
        );
      });
    },
  );

  describe("when a published quiz of the account gets a new version", () => {
    it("gives the id of the draft that edits it", async () => {
      vi.mocked(importNewVersion).mockResolvedValueOnce("v2");
      const store = createMemoryDraftStore();
      const { result } = render(store);

      expect(await result.current.startNewVersion("a1")).toBe("v2");
      expect(importNewVersion).toHaveBeenCalledWith(
        "a1",
        store,
        expect.anything(),
      );
    });

    it("gives nothing when it fails on the way", async () => {
      vi.mocked(importNewVersion).mockRejectedValueOnce(new Error("offline"));
      const { result } = render();

      expect(await result.current.startNewVersion("a1")).toBeUndefined();
    });
  });
});
