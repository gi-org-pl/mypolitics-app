import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { GlossaryContext } from "@/utils/glossary/glossaryContext";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PANEL_CATEGORIES } from "../CategoriesPanel.fixtures";
import { CategoryCard } from "./CategoryCard";
import type { CategoryCardProps } from "./CategoryCard.types";

const renderCard = (props: Partial<CategoryCardProps> = {}) => {
  const handlers = {
    onRename: vi.fn(),
    onHiddenChange: vi.fn(),
    onImportanceChange: vi.fn(),
    onDelete: vi.fn(),
  };
  const openGlossary = vi.fn();

  renderWithI18n(
    <GlossaryContext value={openGlossary}>
      <ul>
        <CategoryCard category={PANEL_CATEGORIES[1]} {...handlers} {...props} />
      </ul>
    </GlossaryContext>,
  );

  return { ...handlers, openGlossary };
};

describe("<CategoryCard />", () => {
  describe("given a category", () => {
    it("edits its name in place and counts its questions", () => {
      const { onRename } = renderCard();

      const name = screen.getByRole("textbox", { name: "Nazwa kategorii" });

      expect((name as HTMLInputElement).value).toBe("Finanse");
      expect(name.getAttribute("aria-invalid")).not.toBe("true");
      expect(screen.getByText("Pytania w kategorii: 2")).toBeTruthy();

      fireEvent.change(name, { target: { value: "Podatki" } });

      expect(onRename).toHaveBeenCalledWith("Podatki");
    });

    it("selects its importance, and sets another one", () => {
      const { onImportanceChange } = renderCard();

      expect(
        screen.getByRole("radio", { name: "⅔×" }).getAttribute("aria-checked"),
      ).toBe("true");

      fireEvent.click(screen.getByRole("radio", { name: "¼×" }));

      expect(onImportanceChange).toHaveBeenCalledWith(0.25);
    });

    it("opens the glossary on the category entry from 'Znaczenie kategorii'", () => {
      const { openGlossary } = renderCard();

      fireEvent.click(
        screen.getByRole("button", { name: "Znaczenie kategorii" }),
      );

      expect(openGlossary).toHaveBeenCalledWith("category");
    });

    it("hides it and asks to delete it", () => {
      const { onHiddenChange, onDelete } = renderCard();

      fireEvent.click(
        screen.getByRole("button", {
          name: "Widoczna dla uczestnika: Finanse",
        }),
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Usuń kategorię: Finanse" }),
      );

      expect(onHiddenChange).toHaveBeenCalledWith(true);
      expect(onDelete).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a category without a name", () => {
    it("marks the name as missing", () => {
      renderCard({ category: { ...PANEL_CATEGORIES[1], name: " " } });

      expect(
        screen.getByRole("button", { name: "Usuń kategorię: bez nazwy" }),
      ).toBeTruthy();
      expect(
        screen
          .getByRole("textbox", { name: "Nazwa kategorii" })
          .closest("[class*='gi-red']"),
      ).toBeTruthy();
    });
  });
});
