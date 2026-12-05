import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorTodoItem } from "./EditorTodoItem";

describe("<EditorTodoItem />", () => {
  describe("given a blocking item", () => {
    it("shows what it is about and what is missing, with a warning", () => {
      renderWithI18n(
        <ul>
          <EditorTodoItem
            title="Pytanie 2"
            message="Wpisz treść pytania"
            isBlocking
            onSelect={vi.fn()}
          />
        </ul>,
      );

      expect(
        screen.getByRole("button", {
          name: "Brakuje Pytanie 2 Wpisz treść pytania",
        }),
      ).toBeVisible();
    });
  });

  describe("given a soft limit", () => {
    it("marks it as a warning only", () => {
      renderWithI18n(
        <ul>
          <EditorTodoItem
            title="Pytania"
            message="Quiz ma bardzo dużo pytań"
            isBlocking={false}
            onSelect={vi.fn()}
          />
        </ul>,
      );

      expect(screen.getByRole("img", { name: "Uwaga" })).toBeVisible();
    });
  });

  describe("when pressed", () => {
    it("asks to go to the place", () => {
      const onSelect = vi.fn();
      renderWithI18n(
        <ul>
          <EditorTodoItem
            title="Pytanie 2"
            message="Wpisz treść pytania"
            isBlocking
            onSelect={onSelect}
          />
        </ul>,
      );

      fireEvent.click(screen.getByRole("button"));

      expect(onSelect).toHaveBeenCalledTimes(1);
    });
  });
});
