import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { QuizDraftIssue } from "@/types/quiz-draft";
import {
  createTestDraft,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorTodoList } from "./EditorTodoList";

const ISSUES: QuizDraftIssue[] = [
  {
    code: "question.unmatched",
    tab: "questions",
    entityId: QUESTION_ID,
    blocking: true,
  },
  { code: "modules.none", tab: "results", blocking: true },
];

const renderList = (props: { onSelect?: () => void; onClose?: () => void }) =>
  renderWithI18n(
    <EditorTodoList
      id="todo"
      issues={ISSUES}
      draft={createTestDraft()}
      onSelect={props.onSelect ?? vi.fn()}
      onClose={props.onClose ?? vi.fn()}
    />,
  );

describe("<EditorTodoList />", () => {
  describe("given what is left", () => {
    it("is a dialog named with the count that lists every item", () => {
      renderList({});

      expect(
        screen.getByRole("dialog", { name: "Do uzupełnienia 2" }),
      ).toHaveFocus();
      expect(
        screen.getByRole("button", {
          name: "Brakuje Pytanie 1 Żadna odpowiedź nie wpływa na wynik",
        }),
      ).toBeVisible();
      expect(
        screen.getByRole("button", {
          name: "Brakuje Wyniki Dodaj moduł wyników",
        }),
      ).toBeVisible();
    });
  });

  describe("when an item is pressed", () => {
    it("hands over its issue", () => {
      const onSelect = vi.fn();
      renderList({ onSelect });

      fireEvent.click(screen.getAllByRole("button")[1]);

      expect(onSelect).toHaveBeenCalledWith(ISSUES[1]);
    });
  });

  describe("when the dimmed editor is pressed", () => {
    it("closes", () => {
      const onClose = vi.fn();
      const { container } = renderList({ onClose });

      fireEvent.click(container.querySelector("div[aria-hidden]") as Element);

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });
});
