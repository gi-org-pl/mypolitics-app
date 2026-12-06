import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { NewQuestion } from "@/components/editor/GhostQuestion/GhostQuestion.types";
import type { QuizDraft } from "@/types/quiz-draft";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import {
  CATEGORY_ID,
  createTestDraft,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";

import { useCreateQuestion } from "./useCreateQuestion";

let create: (question: NewQuestion) => void = () => undefined;

// The questions as cards with their text fields, as Pytania draws them.
const Questions = () => {
  const { draft } = useEditorDraft();

  create = useCreateQuestion();

  return draft.questions.map((question) => (
    <div key={question.id} data-editor-entity={question.id}>
      <textarea
        aria-label={question.id}
        defaultValue={question.copies[0]?.value ?? ""}
      />
    </div>
  ));
};

describe("useCreateQuestion()", () => {
  describe("when the outline question is given a text", () => {
    it("adds a question at the end, in the category, with that text", () => {
      const onChange = vi.fn();

      render(
        <EditorDraftScene draft={createTestDraft()} onChange={onChange}>
          <Questions />
        </EditorDraftScene>,
      );
      act(() => create({ text: "Pa", categoryId: CATEGORY_ID }));

      const draft = onChange.mock.lastCall?.[0] as QuizDraft;

      expect(draft.questions).toHaveLength(2);
      expect(draft.questions[1]).toMatchObject({
        kind: "single",
        categoryId: CATEGORY_ID,
        answers: [],
        copies: [{ key: "text", lang: "pl", value: "Pa" }],
      });
    });

    it("puts the focus at the end of the new card's text", () => {
      const onChange = vi.fn();

      render(
        <EditorDraftScene draft={createTestDraft()} onChange={onChange}>
          <Questions />
        </EditorDraftScene>,
      );
      act(() => create({ text: "Pa", categoryId: null }));

      const draft = onChange.mock.lastCall?.[0] as QuizDraft;
      const field = screen.getByLabelText(draft.questions[1].id);

      expect(draft.questions[1].categoryId).toBeNull();
      expect(field).toHaveFocus();
      expect((field as HTMLTextAreaElement).selectionStart).toBe(2);
    });
  });

  describe("when the new card is not on the page", () => {
    it("adds the question and moves the focus nowhere", () => {
      const onChange = vi.fn();
      const Hidden = () => {
        create = useCreateQuestion();
        return null;
      };

      render(
        <EditorDraftScene draft={createTestDraft()} onChange={onChange}>
          <Hidden />
        </EditorDraftScene>,
      );
      act(() => create({ text: "Pa", categoryId: null }));

      expect(onChange.mock.lastCall?.[0].questions).toHaveLength(2);
      expect(document.body).toHaveFocus();
    });
  });
});
