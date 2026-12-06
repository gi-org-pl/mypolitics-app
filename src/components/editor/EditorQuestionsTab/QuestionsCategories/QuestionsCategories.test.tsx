import { act, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { CategoriesPanelProps } from "@/components/editor/CategoriesPanel/CategoriesPanel.types";
import type { QuizDraft } from "@/types/quiz-draft";
import {
  CATEGORY_ID,
  createTestDraft,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuestionsCategories } from "./QuestionsCategories";

const panels = vi.hoisted(() => [] as CategoriesPanelProps[]);

vi.mock("@/components/editor/CategoriesPanel/CategoriesPanel", () => ({
  CategoriesPanel: (props: CategoriesPanelProps) => {
    panels.push(props);
    return <p>Panel kategorii</p>;
  },
}));

const setup = () => {
  const onChange = vi.fn();
  const onClose = vi.fn();

  renderWithI18n(
    <EditorDraftScene draft={createTestDraft()} onChange={onChange}>
      <QuestionsCategories onClose={onClose} />
    </EditorDraftScene>,
  );

  return {
    panel: () => panels.at(-1) as CategoriesPanelProps,
    onClose,
    last: () => onChange.mock.lastCall?.[0] as QuizDraft,
  };
};

describe("<QuestionsCategories />", () => {
  describe("given a draft", () => {
    it("fills the Kategorie panel with the quiz's categories, sticky on a computer", () => {
      const { panel } = setup();

      expect(screen.getByText("Panel kategorii").parentElement).toHaveClass(
        "md:sticky",
      );
      expect(panel().categories).toEqual([
        {
          id: CATEGORY_ID,
          name: "Transport",
          questionCount: 1,
          axisCount: 1,
          isHidden: false,
          importance: 1,
        },
      ]);
    });
  });

  describe("when the panel is closed", () => {
    it("asks its parent to close it", () => {
      const { panel, onClose } = setup();

      panel().onClose();

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the panel changes a category", () => {
    it("renames, hides, sets the importance, deletes and adds in the draft", () => {
      const { panel, last } = setup();

      act(() => panel().onRename(CATEGORY_ID, "Ruch"));
      expect(last().categories[0].copies[0].value).toBe("Ruch");

      act(() => panel().onHiddenChange(CATEGORY_ID, true));
      expect(last().categories[0].config).toContainEqual({
        key: "hidden",
        value: true,
      });

      act(() => panel().onImportanceChange(CATEGORY_ID, 2));
      expect(last().categories[0].config).toContainEqual({
        key: "importance",
        value: 2,
      });

      act(() => panel().onAdd());
      expect(last().categories).toHaveLength(2);

      act(() => panel().onDelete(CATEGORY_ID));
      expect(last().categories.map(({ id }) => id)).not.toContain(CATEGORY_ID);
    });
  });
});
