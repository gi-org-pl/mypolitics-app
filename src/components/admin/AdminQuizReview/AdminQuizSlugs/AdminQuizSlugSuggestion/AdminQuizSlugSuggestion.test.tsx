import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizSlugSuggestion } from "./AdminQuizSlugSuggestion";

describe("<AdminQuizSlugSuggestion />", () => {
  describe("given an address proposed", () => {
    it("shows its path on a button that names the address it adds", () => {
      renderWithI18n(
        <AdminQuizSlugSuggestion
          slug="woda"
          isDisabled={false}
          onAdd={vi.fn()}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Dodaj adres: /quizzes/woda" }),
      ).toHaveTextContent("/quizzes/woda");
      expect(screen.getByText("/quizzes/")).toHaveClass("max-sm:sr-only");
    });
  });

  describe("when it is pressed", () => {
    it("adds the address", () => {
      const onAdd = vi.fn();

      renderWithI18n(
        <AdminQuizSlugSuggestion
          slug="woda"
          isDisabled={false}
          onAdd={onAdd}
        />,
      );
      fireEvent.click(screen.getByRole("button"));

      expect(onAdd).toHaveBeenCalledTimes(1);
    });
  });

  describe("while a save runs", () => {
    it("does not react", () => {
      const onAdd = vi.fn();

      renderWithI18n(
        <AdminQuizSlugSuggestion slug="woda" isDisabled onAdd={onAdd} />,
      );
      fireEvent.click(screen.getByRole("button"));

      expect(screen.getByRole("button")).toBeDisabled();
      expect(onAdd).not.toHaveBeenCalled();
    });
  });
});
