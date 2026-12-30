import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { exportDraft } from "@/services/draft-store/utils/exportDraft";
import { AccountUnreachableError } from "@/services/draft-store/utils/publication/AccountUnreachableError";
import { changeQuizStatus } from "@/services/owner-quizzes/client/changeQuizStatus";
import { deleteQuiz } from "@/services/owner-quizzes/client/deleteQuiz";
import { downloadTextFile } from "@/utils/file/downloadTextFile";
import {
  createReadyDraft,
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { useMyQuizOperations } from "./useMyQuizOperations";

vi.mock("@/utils/file/downloadTextFile", () => ({ downloadTextFile: vi.fn() }));
vi.mock("@/services/owner-quizzes/client/changeQuizStatus", () => ({
  changeQuizStatus: vi.fn(),
}));
vi.mock("@/services/owner-quizzes/client/deleteQuiz", () => ({
  deleteQuiz: vi.fn(),
}));
vi.mock("@/services/draft-store/utils/exportDraft", async (importOriginal) => ({
  exportDraft: vi.fn(
    (
      await importOriginal<
        typeof import("@/services/draft-store/utils/exportDraft")
      >()
    ).exportDraft,
  ),
}));

const storeWithDraft = async (status: "draft" | "in_review" = "draft") => {
  const store = createMemoryDraftStore();

  await store.create({ ...createTestDraft(), status });

  return store;
};

const wrapper = ({ children }: { children: ReactNode }) =>
  createElement(I18nProvider, { i18n }, children);

const render = (store: ReturnType<typeof createMemoryDraftStore>) =>
  renderHook(() => useMyQuizOperations(store), { wrapper }).result.current;

const pickedFile = (content: BlobPart) => new File([content], "quiz.json");

describe("useMyQuizOperations()", () => {
  beforeEach(() => vi.mocked(downloadTextFile).mockClear());

  describe("when a draft is duplicated", () => {
    it("stores a copy named in the language of the page", async () => {
      const store = await storeWithDraft();

      expect(await render(store).duplicate(DRAFT_ID)).toBe(true);

      const titles = (await store.list()).map(({ title }) => title);
      expect(titles).toContain("Jakie miasto chcesz? (kopia)");
    });

    it("answers false for a draft that is not there", async () => {
      expect(await render(createMemoryDraftStore()).duplicate(DRAFT_ID)).toBe(
        false,
      );
    });

    it("answers false when the store throws", async () => {
      const store = await storeWithDraft();
      vi.spyOn(store, "load").mockRejectedValue(new Error("blocked"));

      expect(await render(store).duplicate(DRAFT_ID)).toBe(false);
    });
  });

  describe("when a draft is saved as a file", () => {
    it("hands the browser its file", async () => {
      const store = await storeWithDraft();

      expect(await render(store).exportFile(DRAFT_ID)).toBe(true);
      expect(downloadTextFile).toHaveBeenCalledWith(
        "jakie-miasto-chcesz.json",
        expect.stringContaining('"schemaVersion"'),
      );
    });

    it("answers false for a draft that is not there", async () => {
      expect(await render(createMemoryDraftStore()).exportFile(DRAFT_ID)).toBe(
        false,
      );
      expect(downloadTextFile).not.toHaveBeenCalled();
    });

    it("answers false when the store throws", async () => {
      const store = await storeWithDraft();
      vi.spyOn(store, "load").mockRejectedValue(new Error("blocked"));

      expect(await render(store).exportFile(DRAFT_ID)).toBe(false);
    });

    it("answers false when the file cannot be made", async () => {
      const store = await storeWithDraft();
      vi.mocked(exportDraft).mockRejectedValueOnce(new Error("blob"));

      expect(await render(store).exportFile(DRAFT_ID)).toBe(false);
    });
  });

  describe("when a draft is deleted", () => {
    it("is gone from the store", async () => {
      const store = await storeWithDraft();

      expect(await render(store).remove(DRAFT_ID)).toBe(true);
      expect(await store.list()).toEqual([]);
    });

    it("answers false when the store throws", async () => {
      const store = await storeWithDraft();
      vi.spyOn(store, "remove").mockRejectedValue(new Error("blocked"));

      expect(await render(store).remove(DRAFT_ID)).toBe(false);
    });

    it("says when the account did not answer about its copy", async () => {
      const store = await storeWithDraft();
      vi.spyOn(store, "remove").mockRejectedValue(
        new AccountUnreachableError(),
      );

      expect(await render(store).remove(DRAFT_ID)).toBe("unreachable");
    });

    it("says why the account kept its copy", async () => {
      const store = await storeWithDraft();
      vi.spyOn(store, "remove").mockResolvedValue("forbidden");

      expect(await render(store).remove(DRAFT_ID)).toEqual({
        keptCopy: "forbidden",
      });
    });
  });

  describe("when a draft waiting for review is taken back", () => {
    it("is a draft again", async () => {
      const store = await storeWithDraft("in_review");

      expect(await render(store).withdrawDraft(DRAFT_ID)).toBe(true);
      expect((await store.list())[0].status).toBe("draft");
    });

    it("answers false when the draft cannot be read", async () => {
      const store = await storeWithDraft("in_review");
      vi.spyOn(store, "load").mockRejectedValue(new Error("blocked"));

      expect(await render(store).withdrawDraft(DRAFT_ID)).toBe(false);
    });

    it("is done when the draft already came back from review", async () => {
      const store = await storeWithDraft("draft");

      expect(await render(store).withdrawDraft(DRAFT_ID)).toBe(true);
      expect((await store.list())[0].status).toBe("draft");
    });

    it("answers false when the store refuses", async () => {
      const store = await storeWithDraft("in_review");
      vi.spyOn(store, "withdraw").mockResolvedValue({
        ok: false,
        error: "remote",
      });

      expect(await render(store).withdrawDraft(DRAFT_ID)).toBe(false);
    });

    it("answers false for a draft that is not there", async () => {
      expect(
        await render(createMemoryDraftStore()).withdrawDraft(DRAFT_ID),
      ).toBe(false);
    });

    it("answers false when the store throws", async () => {
      const store = await storeWithDraft("in_review");
      vi.spyOn(store, "withdraw").mockRejectedValue(new Error("blocked"));

      expect(await render(store).withdrawDraft(DRAFT_ID)).toBe(false);
    });
  });

  describe("when a quiz of the account changes its status", () => {
    it("asks the API on the owner's client", async () => {
      vi.mocked(changeQuizStatus).mockResolvedValue({
        ok: true,
        status: "READY_FOR_REVIEW",
        reviewNote: null,
      });

      expect(
        await render(createMemoryDraftStore()).changeStatus(
          "a1",
          "READY_FOR_REVIEW",
        ),
      ).toEqual({ ok: true, status: "READY_FOR_REVIEW", reviewNote: null });
      expect(changeQuizStatus).toHaveBeenCalledWith(
        expect.anything(),
        "a1",
        "READY_FOR_REVIEW",
      );
    });
  });

  describe("when a draft of the account is deleted", () => {
    it("asks the API on the owner's client", async () => {
      vi.mocked(deleteQuiz).mockResolvedValue({ ok: true });

      expect(await render(createMemoryDraftStore()).deleteQuiz("a1")).toEqual({
        ok: true,
      });
      expect(deleteQuiz).toHaveBeenCalledWith(expect.anything(), "a1");
    });
  });

  describe("when a draft is sent for review", () => {
    it("then waits for review in the store", async () => {
      const store = createMemoryDraftStore();
      await store.create(createReadyDraft());
      const { checkDraft, sendDraft } = render(store);

      expect(await checkDraft(DRAFT_ID)).toEqual({
        blockingCount: 0,
        needsChoice: false,
      });
      expect(await sendDraft(DRAFT_ID)).toBe(true);
      expect((await store.list())[0].status).toBe("in_review");
    });
  });

  describe("when a quiz file is read", () => {
    it("stores it as a new draft", async () => {
      const store = createMemoryDraftStore();
      const file = pickedFile(JSON.stringify(createTestDraft()));

      const imported = await render(store).importFile(file);

      expect(imported.ok).toBe(true);
      expect(await store.list()).toHaveLength(1);
    });

    it("refuses a file that cannot be read", async () => {
      const reading = vi
        .spyOn(FileReader.prototype, "readAsArrayBuffer")
        .mockImplementation(() => {
          throw new Error("gone");
        });

      expect(
        await render(createMemoryDraftStore()).importFile(pickedFile("{}")),
      ).toEqual({ ok: false, error: "not-json" });
      reading.mockRestore();
    });

    it("refuses a file saved in another encoding than UTF-8 instead of losing its letters", async () => {
      const store = createMemoryDraftStore();
      const file = pickedFile(
        Uint8Array.from(
          JSON.stringify(createTestDraft()).replace("Jakie", "Ja³ie"),
          (character) => character.charCodeAt(0),
        ),
      );

      expect(await render(store).importFile(file)).toEqual({
        ok: false,
        error: "not-json",
      });
      expect(await store.list()).toEqual([]);
    });

    it("says the browser did not store it when the store throws", async () => {
      const store = createMemoryDraftStore();
      vi.spyOn(store, "putAsset").mockRejectedValue(new Error("quota"));
      vi.spyOn(store, "create").mockRejectedValue(new Error("quota"));
      const file = pickedFile(JSON.stringify(createTestDraft()));

      expect(await render(store).importFile(file)).toEqual({
        ok: false,
        error: "storage",
      });
    });
  });
});
