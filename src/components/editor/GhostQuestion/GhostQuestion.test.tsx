import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { GhostQuestion } from "./GhostQuestion";
import type { GhostQuestionProps } from "./GhostQuestion.types";

const CATEGORIES = [
  { id: "transport", name: "Transport" },
  { id: "finance", name: "Finanse" },
];

const renderGhost = (props: Partial<GhostQuestionProps> = {}) => {
  const onCreate = vi.fn();

  renderWithI18n(
    <GhostQuestion
      number={4}
      categories={CATEGORIES}
      filterCategoryId={null}
      onCreate={onCreate}
      {...props}
    />,
  );

  return {
    onCreate,
    field: screen.getByRole("textbox", {
      name: "Treść nowego pytania",
    }) as HTMLInputElement,
  };
};

describe("<GhostQuestion />", () => {
  describe("given an empty quiz", () => {
    it("An empty quiz starts from it", () => {
      const { onCreate, field } = renderGhost({ number: 1, categories: [] });

      expect(screen.getByText("Pytanie 1")).toBeTruthy();
      expect(field.placeholder).toBe("Wpisz treść nowego pytania");
      expect(
        screen.getByRole("button", {
          name: "Kategoria nowego pytania: Bez kategorii",
        }),
      ).toHaveProperty("disabled", true);

      fireEvent.change(field, { target: { value: "C" } });

      expect(onCreate).toHaveBeenCalledWith({ text: "C", categoryId: null });
    });
  });

  describe("when something is typed into it", () => {
    it("creates a question with it and stays empty", () => {
      const { onCreate, field } = renderGhost();

      fireEvent.change(field, { target: { value: "Czy" } });

      expect(onCreate).toHaveBeenCalledWith({ text: "Czy", categoryId: null });
      expect(field.value).toBe("");
    });
  });

  describe("given a list filtered by a category", () => {
    it("shows the category on the pill and creates the question in it", () => {
      const { onCreate, field } = renderGhost({ filterCategoryId: "finance" });

      expect(
        screen.getByRole("button", {
          name: "Kategoria nowego pytania: Finanse",
        }).textContent,
      ).toBe("Finanse");

      fireEvent.change(field, { target: { value: "P" } });

      expect(onCreate).toHaveBeenCalledWith({
        text: "P",
        categoryId: "finance",
      });
    });
  });

  describe("when another category is picked on the pill", () => {
    it("creates the question in it, then goes back to the filtered one", () => {
      const { onCreate, field } = renderGhost({ filterCategoryId: "finance" });

      fireEvent.click(screen.getByRole("button"));
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Transport" }));
      fireEvent.change(field, { target: { value: "A" } });
      fireEvent.change(field, { target: { value: "B" } });

      expect(onCreate).toHaveBeenNthCalledWith(1, {
        text: "A",
        categoryId: "transport",
      });
      expect(onCreate).toHaveBeenNthCalledWith(2, {
        text: "B",
        categoryId: "finance",
      });
    });
  });
});
