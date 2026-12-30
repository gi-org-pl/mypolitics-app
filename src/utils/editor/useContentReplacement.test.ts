import { act, renderHook } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import type { DraftOperation, DraftSaveStatus } from "@/types/editor";
import type { QuizDraft } from "@/types/quiz-draft";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { useContentReplacement } from "./useContentReplacement";

const FILE_NAME = "quiz.json";

const titled = (value: string, changes: Partial<QuizDraft> = {}) => ({
  ...createTestDraft(),
  copies: [{ key: "title", lang: "pl", value }],
  ...changes,
});

const renderReplacement = (
  initialDraft: QuizDraft = titled("Teraz"),
  status: DraftSaveStatus = "saved",
) => {
  const onApply = vi.fn();
  const view = renderHook(() => {
    const [draft, setDraft] = useState(initialDraft);
    const apply = (operation: DraftOperation) => {
      onApply();
      setDraft(operation);
    };

    return {
      draft,
      apply,
      ...useContentReplacement({ draft, status, apply }),
    };
  });
  const title = () => view.result.current.draft.copies[0].value;

  return { ...view, onApply, title };
};

describe("useContentReplacement()", () => {
  describe("when the content is replaced", () => {
    it("takes it in one edit of the same draft and keeps the one before", () => {
      const { result, onApply, title } = renderReplacement();

      expect(result.current.replacement).toBeUndefined();
      act(() =>
        result.current.replaceContent(
          titled("Z pliku", { id: "file" }),
          FILE_NAME,
        ),
      );

      expect(title()).toBe("Z pliku");
      expect(result.current.draft.id).toBe(DRAFT_ID);
      expect(onApply).toHaveBeenCalledTimes(1);
      expect(result.current.replacement).toEqual({
        fileName: FILE_NAME,
        other: titled("Teraz"),
        isUndone: false,
      });
    });
  });

  describe("when it is swapped back and again, with an edit in between", () => {
    it("loses neither of the two", () => {
      const { result, title } = renderReplacement();

      act(() => result.current.replaceContent(titled("Z pliku"), FILE_NAME));
      act(() => result.current.apply(() => titled("Z pliku, poprawiony")));
      act(() => result.current.swapContent());

      expect(title()).toBe("Teraz");
      expect(result.current.replacement?.isUndone).toBe(true);

      act(() => result.current.swapContent());

      expect(title()).toBe("Z pliku, poprawiony");
      expect(result.current.replacement?.isUndone).toBe(false);
    });
  });

  describe("when there is nothing to swap", () => {
    it("changes nothing", () => {
      const { result, onApply } = renderReplacement();

      act(() => result.current.swapContent());
      act(() => result.current.replaceContent(titled("Z pliku"), FILE_NAME));
      act(() => result.current.forgetReplacement());
      act(() => result.current.swapContent());

      expect(onApply).toHaveBeenCalledTimes(1);
      expect(result.current.replacement).toBeUndefined();
    });
  });

  describe.each<[string, QuizDraft, DraftSaveStatus]>([
    ["waiting for review", titled("Teraz", { status: "in_review" }), "saved"],
    ["changed on another device", titled("Teraz"), "conflict"],
  ])("given a draft %s", (_name, draft, status) => {
    it("leaves it as it is", () => {
      const { result, onApply, title } = renderReplacement(draft, status);

      act(() => result.current.replaceContent(titled("Z pliku"), FILE_NAME));

      expect(title()).toBe("Teraz");
      expect(onApply).not.toHaveBeenCalled();
      expect(result.current.replacement).toBeUndefined();
    });
  });
});
