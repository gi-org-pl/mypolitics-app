import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { NewAxisInput, QuizDraft } from "@/types/quiz-draft";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { useCreateAxis } from "./useCreateAxis";

let create: (input: NewAxisInput) => void = () => undefined;

// The axes as rows with their title fields, as Podstawy draws them.
const Axes = () => {
  const { draft } = useEditorDraft();

  create = useCreateAxis();

  return draft.axes.map((axis) => (
    <div key={axis.id} data-editor-entity={axis.id}>
      <textarea
        aria-label={axis.id}
        defaultValue={axis.copies[0]?.value ?? ""}
      />
    </div>
  ));
};

describe("useCreateAxis()", () => {
  describe("when the outline axis is given a title", () => {
    it("adds the axis and puts the focus at the end of its title", () => {
      const onChange = vi.fn();

      render(
        <EditorDraftScene draft={createTestDraft()} onChange={onChange}>
          <Axes />
        </EditorDraftScene>,
      );
      act(() => create({ name: "Pa" }));

      const draft = onChange.mock.lastCall?.[0] as QuizDraft;
      const field = screen.getByLabelText(draft.axes[1].id);

      expect(draft.axes[1].copies[0].value).toBe("Pa");
      expect(field).toHaveFocus();
      expect((field as HTMLTextAreaElement).selectionStart).toBe(2);
    });
  });

  describe("when the new row is not on the page", () => {
    it("adds the axis and moves the focus nowhere", () => {
      const onChange = vi.fn();
      const Hidden = () => {
        create = useCreateAxis();
        return null;
      };

      render(
        <EditorDraftScene draft={createTestDraft()} onChange={onChange}>
          <Hidden />
        </EditorDraftScene>,
      );
      act(() => create({ kind: "compass_x" }));

      expect(onChange.mock.lastCall?.[0].axes[1].kind).toBe("compass_x");
      expect(document.body).toHaveFocus();
    });
  });
});
