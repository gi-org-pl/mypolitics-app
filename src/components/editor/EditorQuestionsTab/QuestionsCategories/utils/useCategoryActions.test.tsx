import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import {
  AXIS_ID,
  CATEGORY_ID,
  createTestDraft,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";

import { useCategoryActions } from "./useCategoryActions";

const setup = () => {
  const onChange = vi.fn();
  const { result } = renderHook(() => useCategoryActions(), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <EditorDraftScene draft={createTestDraft()} onChange={onChange}>
        {children}
      </EditorDraftScene>
    ),
  });

  return {
    actions: result,
    last: () => onChange.mock.lastCall?.[0] as QuizDraft,
  };
};

describe("useCategoryActions()", () => {
  describe("when a category is renamed", () => {
    it("changes its name in the language the editor edits", () => {
      const { actions, last } = setup();

      act(() => actions.current.rename(CATEGORY_ID, "Ruch"));

      expect(last().categories[0].copies).toEqual([
        { key: "name", lang: "pl", value: "Ruch" },
      ]);
    });
  });

  describe("when a category is hidden", () => {
    it("sets its hidden key", () => {
      const { actions, last } = setup();

      act(() => actions.current.setHidden(CATEGORY_ID, true));

      expect(last().categories[0].config).toContainEqual({
        key: "hidden",
        value: true,
      });
    });
  });

  describe("when its importance is changed", () => {
    it("sets its importance key", () => {
      const { actions, last } = setup();

      act(() => actions.current.setImportance(CATEGORY_ID, 2));

      expect(last().categories[0].config).toContainEqual({
        key: "importance",
        value: 2,
      });
    });
  });

  describe("when a category is deleted", () => {
    it("leaves its questions and axes without one", () => {
      const { actions, last } = setup();

      act(() => actions.current.remove(CATEGORY_ID));

      expect(last().categories).toEqual([]);
      expect(last().questions[0].id).toBe(QUESTION_ID);
      expect(last().questions[0].categoryId).toBeNull();
      expect(last().axes[0].id).toBe(AXIS_ID);
      expect(last().axes[0].categoryId).toBeNull();
    });
  });

  describe("when a category is added", () => {
    it("appends one with an empty name to type", () => {
      const { actions, last } = setup();

      act(() => actions.current.add());

      const added = last().categories[1];

      expect(last().categories).toHaveLength(2);
      expect(added.id).not.toBe(CATEGORY_ID);
      expect(added.copies).toEqual([{ key: "name", lang: "pl", value: "" }]);
    });
  });
});
