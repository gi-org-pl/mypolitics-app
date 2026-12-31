import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook, waitFor } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { QuizDraftStore } from "@/types/draft-store";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import {
  createAiDocument,
  toReplyText,
} from "@/utils/quiz-draft/ai/aiReply.fixtures";
import { createReadySampleQuiz } from "@/utils/quiz-draft/sampleQuiz";

import { COPY_PARTS } from "../EditorStart.constants";
import { useEditorStart } from "./useEditorStart";

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));

const wrapper = ({ children }: { children: ReactNode }) =>
  createElement(I18nProvider, { i18n }, children);

const renderStart = (store: QuizDraftStore = createMemoryDraftStore()) => {
  const onCreated = vi.fn();
  const view = renderHook(() => useEditorStart({ store, onCreated }), {
    wrapper,
  });

  return { ...view, store, onCreated };
};

describe("useEditorStart()", () => {
  beforeEach(() => vi.mocked(sendPosthogEvent).mockClear());

  describe("given no way chosen", () => {
    it("has nothing to show or create, and creating does nothing", async () => {
      const store = createMemoryDraftStore();
      const create = vi.spyOn(store, "create");
      const { result } = renderStart(store);

      await act(() => result.current.create());

      expect(result.current.counts).toBeUndefined();
      expect(result.current.canCreate).toBe(false);
      expect(create).not.toHaveBeenCalled();
    });
  });

  describe("given a copy with every part unticked", () => {
    it("cannot create", async () => {
      const { result } = renderStart();

      act(() => {
        result.current.setMode("copy");
        result.current.setSourceKey("sample");
      });
      await waitFor(() =>
        expect(result.current.sourceDraft.status).toBe("ready"),
      );
      act(() => {
        for (const part of COPY_PARTS) result.current.copy.togglePart(part);
      });

      expect(result.current.copy.choice.parts.has("description")).toBe(true);
      act(() => result.current.copy.togglePart("description"));

      expect(result.current.canCreate).toBe(false);
      expect(result.current.counts).toBeUndefined();
    });
  });

  describe("given a draft file in the text", () => {
    it("counts the file's draft", () => {
      const sample = createReadySampleQuiz();
      const { result } = renderStart();

      act(() => {
        result.current.setMode("file");
        result.current.setFile({
          text: JSON.stringify(sample),
          name: "a.json",
        });
      });

      expect(result.current.counts?.questions).toBe(sample.questions.length);
      expect(result.current.fileError).toBeUndefined();
    });
  });

  describe("given a reply of an AI assistant", () => {
    it("counts the quiz it became and stores it as a new draft", async () => {
      const { result, store, onCreated } = renderStart();

      act(() => {
        result.current.setMode("ai");
        result.current.setReply({
          text: toReplyText(createAiDocument()),
          name: "",
        });
      });

      expect(result.current.replyRead?.ok).toBe(true);
      expect(result.current.counts).toMatchObject({
        questions: 3,
        orientations: 2,
        axes: 1,
        resultModules: 2,
        language: "pl",
      });
      expect(result.current.canCreate).toBe(true);

      await act(() => result.current.create());

      const [summary] = await store.list();

      expect(onCreated).toHaveBeenCalledWith(summary.id);
      expect(summary.title).toBe("Jakie miasto chcesz?");
      expect(vi.mocked(sendPosthogEvent).mock.calls).toEqual([
        ["editor_way_chosen", { way: "ai" }],
        ["editor_draft_created", { way: "ai" }],
      ]);
    });

    it("cannot create from a reply with problems", () => {
      const { result } = renderStart();

      act(() => {
        result.current.setMode("ai");
        result.current.setReply({ text: "Nie wiem.", name: "" });
      });

      expect(result.current.replyRead).toEqual({
        ok: false,
        problems: [{ code: "no-json" }],
      });
      expect(result.current.counts).toBeUndefined();
      expect(result.current.canCreate).toBe(false);
    });

    it("reads nothing while the reply is blank", () => {
      const { result } = renderStart();

      act(() => {
        result.current.setMode("ai");
        result.current.setReply({ text: "  ", name: "" });
      });

      expect(result.current.replyRead).toBeUndefined();
    });
  });

  describe("when the store throws while creating", () => {
    it("ends failed, ready to try again, until the draft to create changes", async () => {
      const store: QuizDraftStore = {
        ...createMemoryDraftStore(),
        create: async () => {
          throw new Error("quota");
        },
      };
      const { result, onCreated } = renderStart(store);

      act(() => result.current.setMode("blank"));
      await act(() => result.current.create());

      expect(result.current.isFailed).toBe(true);
      expect(result.current.isCreating).toBe(false);
      expect(result.current.canCreate).toBe(true);
      expect(onCreated).not.toHaveBeenCalled();
      expect(sendPosthogEvent).toHaveBeenLastCalledWith("editor_failed", {
        action: "create",
        reason: "failed",
      });

      act(() => result.current.setQuery("miasto"));
      expect(result.current.isFailed).toBe(true);

      act(() => result.current.setTitle("Inny quiz"));
      expect(result.current.isFailed).toBe(false);
    });
  });
});
