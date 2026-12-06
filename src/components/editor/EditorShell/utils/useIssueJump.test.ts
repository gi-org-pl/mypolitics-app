import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { QuizDraftTab } from "@/types/quiz-draft";

import { useIssueJump } from "./useIssueJump";

vi.mock("@/utils/editor/focusEditorEntity", () => ({
  focusEditorEntity: vi.fn(() => true),
}));

const { focusEditorEntity } = await import("@/utils/editor/focusEditorEntity");

describe("useIssueJump", () => {
  describe("given an issue on another tab", () => {
    it("opens the tab and focuses the entity once the tab is open", () => {
      vi.mocked(focusEditorEntity).mockClear();
      const setTab = vi.fn();
      const { result, rerender } = renderHook(
        ({ tab }: { tab: QuizDraftTab }) => useIssueJump(tab, setTab),
        { initialProps: { tab: "basics" as QuizDraftTab } },
      );

      act(() =>
        result.current.jump({
          code: "question.text",
          tab: "questions",
          entityId: "q1",
          blocking: true,
        }),
      );

      expect(setTab).toHaveBeenCalledWith("questions");
      expect(focusEditorEntity).not.toHaveBeenCalled();
      expect(result.current.pending).toMatchObject({ entityId: "q1" });

      rerender({ tab: "questions" });

      expect(focusEditorEntity).toHaveBeenCalledWith("q1");
      expect(result.current.pending).toBeUndefined();
      rerender({ tab: "questions" });
      expect(focusEditorEntity).toHaveBeenCalledTimes(1);
    });
  });

  describe("given an issue of the quiz on the open tab", () => {
    it("focuses the place marked with the issue's code", () => {
      vi.mocked(focusEditorEntity).mockClear();
      const { result } = renderHook(() => useIssueJump("basics", vi.fn()));

      act(() =>
        result.current.jump({
          code: "quiz.title",
          tab: "basics",
          blocking: true,
        }),
      );

      expect(focusEditorEntity).toHaveBeenCalledWith("quiz.title");
    });
  });
});
