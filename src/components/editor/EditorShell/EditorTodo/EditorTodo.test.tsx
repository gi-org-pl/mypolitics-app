import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { QuizDraftIssue } from "@/types/quiz-draft";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorTodo } from "./EditorTodo";

const ISSUE: QuizDraftIssue = {
  code: "modules.none",
  tab: "results",
  blocking: true,
};

describe("<EditorTodo />", () => {
  describe("given nothing left to do", () => {
    it("is not shown", () => {
      const { container } = renderWithI18n(
        <EditorTodo issues={[]} draft={createTestDraft()} onSelect={vi.fn()} />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given things left to do", () => {
    it("is a closed button with the count", () => {
      renderWithI18n(
        <EditorTodo
          issues={[ISSUE]}
          draft={createTestDraft()}
          onSelect={vi.fn()}
        />,
      );

      const button = screen.getByRole("button", {
        name: "Do uzupełnienia 1 do uzupełnienia",
      });
      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(button).toHaveClass("max-md:hover:underline");
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  describe("when pressed", () => {
    it("opens the list it controls", () => {
      renderWithI18n(
        <EditorTodo
          issues={[ISSUE]}
          draft={createTestDraft()}
          onSelect={vi.fn()}
        />,
      );
      const button = screen.getByRole("button", { expanded: false });

      fireEvent.click(button);

      const list = screen.getByRole("dialog");
      expect(button).toHaveAttribute("aria-expanded", "true");
      expect(button).toHaveAttribute("aria-controls", list.id);
    });
  });

  describe("when an item is chosen", () => {
    it("closes the list and goes to the place", () => {
      const onSelect = vi.fn();
      renderWithI18n(
        <EditorTodo
          issues={[ISSUE]}
          draft={createTestDraft()}
          onSelect={onSelect}
        />,
      );
      fireEvent.click(screen.getByRole("button", { expanded: false }));

      fireEvent.click(
        screen.getByRole("button", { name: /Dodaj moduł wyników/ }),
      );

      expect(onSelect).toHaveBeenCalledWith(ISSUE);
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  describe("when the dimmed editor is pressed", () => {
    it("closes the list and gives the focus back to the button", () => {
      const { container } = renderWithI18n(
        <EditorTodo
          issues={[ISSUE]}
          draft={createTestDraft()}
          onSelect={vi.fn()}
        />,
      );
      fireEvent.click(screen.getByRole("button", { expanded: false }));

      fireEvent.click(container.querySelector("div[aria-hidden]") as Element);

      expect(screen.queryByRole("dialog")).toBeNull();
      expect(screen.getByRole("button", { expanded: false })).toHaveFocus();
    });
  });
});
