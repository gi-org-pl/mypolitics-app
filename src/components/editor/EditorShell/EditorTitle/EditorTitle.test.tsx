import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorTitle } from "./EditorTitle";

describe("<EditorTitle />", () => {
  describe("given a title", () => {
    it("shows it in a field named as the quiz's title", () => {
      renderWithI18n(<EditorTitle title="Jakie miasto?" onRename={vi.fn()} />);

      expect(screen.getByRole("textbox", { name: "Tytuł quizu" })).toHaveValue(
        "Jakie miasto?",
      );
    });

    it("has it as the heading of the page", () => {
      renderWithI18n(<EditorTitle title="Jakie miasto?" onRename={vi.fn()} />);

      expect(
        screen.getByRole("heading", { level: 1, name: "Jakie miasto?" }),
      ).toBeInTheDocument();
    });

    it("is the place the list of what is left jumps to for the title", () => {
      const { container } = renderWithI18n(
        <EditorTitle title="" onRename={vi.fn()} />,
      );

      expect(
        container.querySelector('[data-editor-entity="quiz.title"]'),
      ).not.toBeNull();
    });
  });

  describe("given no title", () => {
    it("shows 'Bez tytułu'", () => {
      renderWithI18n(<EditorTitle title="" onRename={vi.fn()} />);

      expect(screen.getByPlaceholderText("Bez tytułu")).toHaveValue("");
      expect(
        screen.getByRole("heading", { level: 1, name: "Bez tytułu" }),
      ).toBeInTheDocument();
    });
  });

  describe("when a new title is typed and Enter is pressed", () => {
    it("renames the quiz", () => {
      const onRename = vi.fn();
      renderWithI18n(<EditorTitle title="Quiz" onRename={onRename} />);
      const field = screen.getByRole("textbox", { name: "Tytuł quizu" });

      field.focus();
      fireEvent.change(field, { target: { value: "Nowy quiz" } });
      fireEvent.keyDown(field, { key: "Enter" });

      expect(onRename).toHaveBeenCalledWith("Nowy quiz");
    });
  });

  describe("given a draft that takes no edits", () => {
    it("is read-only and has no pencil", () => {
      const { container } = renderWithI18n(
        <EditorTitle title="Quiz" isReadOnly onRename={vi.fn()} />,
      );

      expect(screen.getByRole("textbox")).toHaveAttribute("readonly");
      expect(container.querySelector("label")).toHaveClass(
        "border-transparent",
      );
      expect(container.querySelector("span[aria-hidden]")).toBeNull();
    });
  });
});
