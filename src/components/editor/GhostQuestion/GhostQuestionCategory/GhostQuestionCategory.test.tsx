import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { GhostQuestionCategory } from "./GhostQuestionCategory";
import type { GhostQuestionCategoryProps } from "./GhostQuestionCategory.types";

const CATEGORIES = [
  { id: "transport", name: "Transport" },
  { id: "finance", name: "Finanse" },
  { id: "new", name: "" },
];

const renderPill = (props: Partial<GhostQuestionCategoryProps> = {}) => {
  const onPick = vi.fn();

  renderWithI18n(
    <GhostQuestionCategory
      categories={CATEGORIES}
      categoryId={null}
      onPick={onPick}
      {...props}
    />,
  );

  return { onPick, pill: screen.getByRole("button") };
};

describe("<GhostQuestionCategory />", () => {
  describe("given no category", () => {
    it("shows a dimmed dashed 'Kategoria'", () => {
      const { pill } = renderPill();

      expect(pill.textContent).toBe("Kategoria");
      expect(pill.getAttribute("aria-label")).toBe(
        "Kategoria nowego pytania: Bez kategorii",
      );
      expect(pill.className).toContain("border-dashed");
      expect(pill.className).toContain("text-gi-primary/45");
      expect(pill.hasAttribute("disabled")).toBe(false);
    });
  });

  describe("given a category", () => {
    it("shows its name in full colour", () => {
      const { pill } = renderPill({ categoryId: "transport" });

      expect(pill.textContent).toBe("Transport");
      expect(pill.getAttribute("title")).toBe("Transport");
      expect(pill.className).not.toContain("text-gi-primary/45");
    });
  });

  describe("given a category without a name", () => {
    it("says that it has none", () => {
      const { pill } = renderPill({ categoryId: "new" });

      expect(pill.textContent).toBe("Kategoria bez nazwy");
      expect(pill.getAttribute("title")).toBe("Kategoria bez nazwy");
    });
  });

  describe("given a quiz without categories", () => {
    it("is off", () => {
      const { pill } = renderPill({ categories: [] });

      expect(pill.hasAttribute("disabled")).toBe(true);
    });
  });

  describe("when pressed", () => {
    it("opens the menu with a solid outline and closes it on a pick", () => {
      const { onPick, pill } = renderPill({ categoryId: "transport" });

      fireEvent.click(pill);

      expect(pill.getAttribute("aria-expanded")).toBe("true");
      expect(pill.getAttribute("aria-controls")).toBe(
        screen.getByRole("menu").id,
      );
      expect(pill.className).toContain("border-solid");

      fireEvent.click(screen.getByRole("menuitemradio", { name: "Finanse" }));

      expect(onPick).toHaveBeenCalledWith("finance");
      expect(screen.queryByRole("menu")).toBeNull();
      expect(document.activeElement).toBe(pill);
    });

    it("closes the menu on Escape", () => {
      const { pill } = renderPill();

      fireEvent.click(pill);
      fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });

      expect(screen.queryByRole("menu")).toBeNull();
    });
  });
});
