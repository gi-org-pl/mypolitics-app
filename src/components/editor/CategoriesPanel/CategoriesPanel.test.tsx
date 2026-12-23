import { act, fireEvent, screen, within } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { GlossaryContext } from "@/utils/glossary/glossaryContext";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CategoriesPanel } from "./CategoriesPanel";
import { PANEL_CATEGORIES } from "./CategoriesPanel.fixtures";
import type {
  CategoriesPanelItem,
  CategoriesPanelProps,
} from "./CategoriesPanel.types";

const renderPanel = (props: Partial<CategoriesPanelProps> = {}) => {
  const handlers = {
    onRename: vi.fn(),
    onHiddenChange: vi.fn(),
    onImportanceChange: vi.fn(),
    onDelete: vi.fn(),
    onAdd: vi.fn(),
    onClose: vi.fn(),
  };

  renderWithI18n(
    <GlossaryContext value={vi.fn()}>
      <CategoriesPanel categories={PANEL_CATEGORIES} {...handlers} {...props} />
    </GlossaryContext>,
  );

  return handlers;
};

const getCard = (name: string) =>
  screen.getByDisplayValue(name).closest("li") as HTMLElement;

// The panel with categories kept in state, as the questions tab keeps them.
const StatefulPanel = () => {
  const [categories, setCategories] =
    useState<CategoriesPanelItem[]>(PANEL_CATEGORIES);

  return (
    <CategoriesPanel
      categories={categories}
      onRename={vi.fn()}
      onHiddenChange={vi.fn()}
      onImportanceChange={vi.fn()}
      onDelete={(id) =>
        setCategories((current) => current.filter((each) => each.id !== id))
      }
      onAdd={() =>
        setCategories((current) => [
          ...current,
          {
            id: "new",
            name: "",
            questionCount: 0,
            axisCount: 0,
            isHidden: false,
            importance: 1,
          },
        ])
      }
      onClose={vi.fn()}
    />
  );
};

describe("<CategoriesPanel />", () => {
  describe("when it opens", () => {
    it("takes the focus, under its heading", () => {
      renderPanel();

      const panel = screen.getByRole("region", { name: "Kategorie" });

      expect(document.activeElement).toBe(panel);
    });
  });

  describe("given the quiz's categories", () => {
    it("shows a row per category: name, question count, eye, delete and importance", () => {
      renderPanel();

      const card = getCard("Transport");

      expect(screen.getAllByRole("listitem")).toHaveLength(3);
      expect(within(card).getByText("Pytania w kategorii: 2")).toBeTruthy();
      expect(
        within(card).getByRole("button", {
          name: "Widoczna dla uczestnika: Transport",
        }),
      ).toBeTruthy();
      expect(
        within(card).getByRole("button", { name: "Usuń kategorię: Transport" }),
      ).toBeTruthy();
      expect(
        within(card)
          .getByRole("radio", { name: "1×" })
          .getAttribute("aria-checked"),
      ).toBe("true");
    });
  });

  describe("when a name is typed", () => {
    it("renames the category", () => {
      const { onRename } = renderPanel();

      fireEvent.change(screen.getByDisplayValue("Finanse"), {
        target: { value: "Finanse miasta" },
      });

      expect(onRename).toHaveBeenCalledWith("finance", "Finanse miasta");
    });
  });

  describe("when the eye is pressed", () => {
    it("hides a visible category and shows a hidden one", () => {
      const { onHiddenChange } = renderPanel();

      fireEvent.click(
        screen.getByRole("button", {
          name: "Widoczna dla uczestnika: Transport",
        }),
      );
      fireEvent.click(
        screen.getByRole("button", {
          name: "Widoczna dla uczestnika: Samorząd",
        }),
      );

      expect(onHiddenChange.mock.calls).toEqual([
        ["transport", true],
        ["local", false],
      ]);
    });
  });

  describe("when an importance is picked", () => {
    it("sets it on that category", () => {
      const { onImportanceChange } = renderPanel();

      fireEvent.click(
        within(getCard("Samorząd")).getByRole("radio", { name: "2×" }),
      );

      expect(onImportanceChange).toHaveBeenCalledWith("local", 2);
    });
  });

  describe("when delete is pressed", () => {
    it("asks first, saying what happens to its questions and axes", () => {
      const { onDelete } = renderPanel();

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń kategorię: Transport" }),
      );

      const dialog = screen.getByRole("dialog");

      expect(within(dialog).getByText("Usunąć kategorię „Transport”?"));
      expect(dialog.textContent).toContain(
        "Ma 2 pytania. Należy do niej 1 oś. Pytania i osie zostaną, ale bez kategorii - wybierzesz im nową.",
      );
      expect(onDelete).not.toHaveBeenCalled();
    });

    it("deletes once the slider is pushed to the end", () => {
      const { onDelete } = renderPanel();

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń kategorię: Finanse" }),
      );
      fireEvent.keyDown(screen.getByRole("slider"), { key: "End" });

      expect(onDelete).toHaveBeenCalledWith("finance");
    });

    it("names a category without a name as such", () => {
      renderPanel({
        categories: [{ ...PANEL_CATEGORIES[0], name: "" }],
      });

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń kategorię: bez nazwy" }),
      );

      expect(screen.getByText("Usunąć kategorię bez nazwy?")).toBeTruthy();
    });

    it("does not close the panel on the Escape that closes the question", () => {
      const { onClose } = renderPanel();

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń kategorię: Transport" }),
      );
      fireEvent.keyDown(screen.getByRole("slider"), { key: "Escape" });

      expect(onClose).not.toHaveBeenCalled();
    });
  });

  describe("when 'Dodaj kategorię' is pressed", () => {
    it("adds a category and puts the focus in its name", () => {
      renderWithI18n(
        <GlossaryContext value={vi.fn()}>
          <StatefulPanel />
        </GlossaryContext>,
      );

      fireEvent.click(screen.getByRole("button", { name: "Dodaj kategorię" }));

      const names = screen.getAllByRole("textbox", { name: "Nazwa kategorii" });

      expect(names).toHaveLength(4);
      expect(document.activeElement).toBe(names[3]);
    });
  });

  describe("given no categories", () => {
    it("offers only 'Dodaj kategorię'", () => {
      renderPanel({ categories: [] });

      expect(screen.queryByRole("list")).toBeNull();
      expect(
        screen.getByRole("button", { name: "Dodaj kategorię" }),
      ).toBeTruthy();
    });
  });

  describe("when the cross or Escape is pressed", () => {
    it("closes", () => {
      const { onClose } = renderPanel();

      fireEvent.click(
        screen.getByRole("button", { name: "Zamknij kategorie" }),
      );
      fireEvent.keyDown(screen.getByRole("region"), { key: "Escape" });

      expect(onClose).toHaveBeenCalledTimes(2);
    });
  });

  describe("when a category is deleted", () => {
    it("takes the focus back, so that Escape still closes it", () => {
      renderWithI18n(
        <GlossaryContext value={vi.fn()}>
          <StatefulPanel />
        </GlossaryContext>,
      );
      const button = screen.getByRole("button", {
        name: "Usuń kategorię: Transport",
      });

      act(() => button.focus());
      fireEvent.click(button);
      fireEvent.keyDown(screen.getByRole("slider"), { key: "End" });

      expect(screen.getAllByRole("listitem")).toHaveLength(2);
      expect(screen.getByRole("region", { name: "Kategorie" })).toHaveFocus();
    });
  });
});
