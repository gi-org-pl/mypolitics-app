import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { EditorDraftValue } from "@/types/editor";
import type { QuizDraft } from "@/types/quiz-draft";
import { sendPosthogOnce } from "@/utils/analytics/sendPosthogOnce";
import { EditorDraftContext } from "@/utils/editor/editorDraftContext";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { createEditorDraftValue } from "../EditorShell.fixtures";
import { useEditorShell } from "./useEditorShell";

vi.mock("@/utils/editor/useExportDraft", () => {
  const exportDraft = vi.fn(async () => undefined);

  return { useExportDraft: () => exportDraft };
});

vi.mock("@/utils/analytics/sendPosthogOnce", () => ({
  sendPosthogOnce: vi.fn(),
}));

const { useExportDraft } = await import("@/utils/editor/useExportDraft");

const renderShell = (value: EditorDraftValue) =>
  renderHook(() => useEditorShell(), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <MemoryRouter initialEntries={["/editor/d1?tab=questions"]}>
        <EditorDraftContext value={value}>{children}</EditorDraftContext>
      </MemoryRouter>
    ),
  });

describe("useEditorShell", () => {
  describe("given a draft", () => {
    it("reads its title, its tab from the address and what is left", () => {
      const { result } = renderShell(createEditorDraftValue(createTestDraft()));

      expect(result.current.title).toBe("Jakie miasto chcesz?");
      expect(result.current.tab).toBe("questions");
      expect(sendPosthogOnce).toHaveBeenLastCalledWith(
        createTestDraft().id,
        "editor_tab_opened",
        { tab: "questions" },
      );
      expect(result.current.isReadOnly).toBe(false);
      expect(result.current.blockingCount).toBe(
        result.current.issues.filter(({ blocking }) => blocking).length,
      );
      expect(result.current.isReady).toBe(result.current.blockingCount === 0);
    });
  });

  describe("given a draft without a title", () => {
    it("reads an empty title", () => {
      const draft: QuizDraft = { ...createTestDraft(), copies: [] };
      const { result } = renderShell(createEditorDraftValue(draft));

      expect(result.current.title).toBe("");
    });
  });

  describe("given a draft waiting for review", () => {
    it("takes no edits", () => {
      const draft: QuizDraft = { ...createTestDraft(), status: "in_review" };
      const { result } = renderShell(createEditorDraftValue(draft));

      expect(result.current.isReadOnly).toBe(true);
    });
  });

  describe("when the title is renamed", () => {
    it("writes the title of the default language", () => {
      const value = createEditorDraftValue(createTestDraft());
      const apply = vi.spyOn(value, "apply");
      const { result } = renderShell(value);

      act(() => result.current.rename("Nowy"));

      const operation = apply.mock.calls[0]?.[0];
      expect(operation?.(createTestDraft()).copies).toContainEqual({
        key: "title",
        lang: "pl",
        value: "Nowy",
      });
    });
  });

  describe("when saving is retried, the draft reloaded or exported", () => {
    it("asks the provider and the export", () => {
      const value = createEditorDraftValue(createTestDraft(), "failed");
      const saveNow = vi.spyOn(value, "saveNow");
      const reload = vi.spyOn(value, "reload");
      const { result } = renderShell(value);

      act(() => {
        result.current.retry();
        result.current.reload();
        result.current.exportDraft();
      });

      expect(saveNow).toHaveBeenCalledTimes(1);
      expect(reload).toHaveBeenCalledTimes(1);
      expect(useExportDraft()).toHaveBeenCalledTimes(1);
    });
  });

  describe("given the reason the last save or send failed", () => {
    it("passes it on", () => {
      const { result } = renderShell(
        createEditorDraftValue(createTestDraft(), "saved", "remote"),
      );

      expect(result.current.error).toBe("remote");
    });

    it("has none when nothing failed", () => {
      const { result } = renderShell(createEditorDraftValue(createTestDraft()));

      expect(result.current.error).toBeUndefined();
    });
  });

  describe("given what the API found at the last send", () => {
    it("lists it after what the draft lacks, without blocking the next send", () => {
      const draft = createTestDraft();
      const { result } = renderShell(
        createEditorDraftValue(draft, "saved", "not-ready", {
          reviewProblems: [
            {
              code: "missing_translation",
              entity: "question",
              entityId: "q1",
              field: "text",
            },
          ],
        }),
      );

      expect(result.current.issues.at(-1)).toEqual({
        code: "review.translation",
        tab: "questions",
        entityId: "q1",
        blocking: false,
      });
      expect(result.current.blockingCount).toBe(
        renderShell(createEditorDraftValue(draft)).result.current.blockingCount,
      );
    });
  });

  describe("when the conflict's reload cannot read the draft", () => {
    it("says so until the next try", async () => {
      const value = createEditorDraftValue(
        createTestDraft(),
        "conflict",
        "account-conflict",
      );
      const reload = vi
        .spyOn(value, "reload")
        .mockResolvedValueOnce(false)
        .mockResolvedValueOnce(true);
      const { result } = renderShell(value);

      await act(async () => {
        result.current.reload();
      });
      expect(result.current.isReloadFailed).toBe(true);

      await act(async () => {
        result.current.reload();
      });
      expect(result.current.isReloadFailed).toBe(false);
      expect(reload).toHaveBeenCalledTimes(2);
    });
  });

  describe("given the account's copy of the draft", () => {
    it("passes on where it stands and its retry", () => {
      const value = createEditorDraftValue(
        createTestDraft(),
        "saved",
        undefined,
        {
          accountStatus: "failed",
        },
      );
      const retryAccount = vi.spyOn(value, "retryAccount");
      const { result } = renderShell(value);

      result.current.retryAccount();

      expect(result.current.accountStatus).toBe("failed");
      expect(retryAccount).toHaveBeenCalledTimes(1);
    });
  });
});
