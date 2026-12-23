import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { GlossaryContext } from "@/utils/glossary/glossaryContext";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AddModuleMenu } from "./AddModuleMenu";
import type { AddModuleMenuProps } from "./AddModuleMenu.types";

const NAMES = [
  "Nagłówek",
  "Pojedyncza oś",
  "Oś dwustronna",
  "Zestaw osi",
  "Ranking",
  "Kompas",
  "Archetyp",
  "Cechy",
];

const renderMenu = (props: Partial<AddModuleMenuProps> = {}) => {
  const handlers = { onAdd: vi.fn(), onClose: vi.fn(), openGlossary: vi.fn() };

  renderWithI18n(
    <GlossaryContext value={handlers.openGlossary}>
      <AddModuleMenu
        hasHeader={false}
        onAdd={handlers.onAdd}
        onClose={handlers.onClose}
        {...props}
      />
    </GlossaryContext>,
  );

  return handlers;
};

const getTypeButton = (name: string) => screen.getByRole("button", { name });

const getSection = () => screen.getByRole("region", { name: "Dodaj moduł" });

const getSheet = () => screen.getByRole("dialog", { name: "Dodaj moduł" });

const getScrim = () =>
  document.querySelector<HTMLElement>(".bg-gi-dark-primary\\/40");

describe("<AddModuleMenu />", () => {
  describe("given a quiz without a header", () => {
    it("lists the eight types in the order of the module types", () => {
      renderMenu();

      const tiles = within(getSection()).getAllByRole("listitem");

      expect(tiles).toHaveLength(8);
      tiles.forEach((tile, index) => {
        expect(tile).toHaveTextContent(NAMES[index]);
      });
    });

    it("gives every type a picture and one line", () => {
      renderMenu();

      expect(screen.getAllByTestId("module-illustration")).toHaveLength(7);
      expect(screen.getByTestId("add-module-header-drawing")).toBeVisible();
      expect(getTypeButton("Kompas")).toHaveAccessibleDescription(
        "Mapa z dwóch osi",
      );
    });

    it("offers the header", () => {
      const { onAdd } = renderMenu();

      fireEvent.click(getTypeButton("Nagłówek"));

      expect(onAdd).toHaveBeenCalledWith("header");
      expect(screen.queryByText("Dodany")).toBeNull();
    });

    describe("when a type is pressed", () => {
      it("adds a module of that type", () => {
        const { onAdd } = renderMenu();

        fireEvent.click(getTypeButton("Ranking"));

        expect(onAdd).toHaveBeenCalledExactlyOnceWith("horizontal_bar");
      });
    });
  });

  describe("given a quiz with a header", () => {
    it("The header is not offered when the quiz has one", () => {
      const { onAdd } = renderMenu({ hasHeader: true });

      const header = getTypeButton("Nagłówek");
      fireEvent.click(header);

      expect(header).toBeDisabled();
      expect(header).toHaveAccessibleDescription("Dodany");
      expect(onAdd).not.toHaveBeenCalled();
    });

    it("still offers every other type", () => {
      renderMenu({ hasHeader: true });

      for (const name of NAMES.slice(1)) {
        expect(getTypeButton(name)).toBeEnabled();
      }
    });
  });

  describe("when the glossary term is pressed", () => {
    it("opens the glossary on the result module", () => {
      const { openGlossary } = renderMenu();

      fireEvent.click(screen.getByRole("button", { name: "moduł" }));

      expect(openGlossary).toHaveBeenCalledWith("result-module");
    });
  });

  describe("given the phone sheet is closed", () => {
    it("shows the menu from the computer width only, without dimming the editor", () => {
      renderMenu();

      expect(getSection()).toHaveClass("hidden", "md:flex");
      expect(getSection()).not.toHaveFocus();
      expect(getScrim()).toBeNull();
    });

    it("ignores Escape", () => {
      const { onClose } = renderMenu();

      fireEvent.keyDown(getSection(), { key: "Escape" });

      expect(onClose).not.toHaveBeenCalled();
    });
  });

  describe("given the phone sheet is open", () => {
    it("shows it and takes the focus", () => {
      renderMenu({ isSheetOpen: true });

      expect(getSheet()).not.toHaveClass("hidden");
      expect(getSheet()).toHaveFocus();
    });

    it("is a dialog that keeps the focus inside", () => {
      renderMenu({ isSheetOpen: true });

      fireEvent.keyDown(getSheet(), { key: "Tab", shiftKey: true });

      expect(getSheet()).toHaveAttribute("aria-modal", "true");
      expect(getTypeButton(NAMES[NAMES.length - 1])).toHaveFocus();
    });

    it("closes with the cross", () => {
      const { onClose } = renderMenu({ isSheetOpen: true });

      fireEvent.click(
        screen.getByRole("button", { name: "Zamknij dodawanie modułu" }),
      );

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("closes with Escape", () => {
      const { onClose } = renderMenu({ isSheetOpen: true });

      fireEvent.keyDown(getSheet(), { key: "Escape" });

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("closes on a press on the dimmed editor", () => {
      const { onClose } = renderMenu({ isSheetOpen: true });

      fireEvent.click(getScrim() as HTMLElement);

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("does not close on other keys", () => {
      const { onClose } = renderMenu({ isSheetOpen: true });

      fireEvent.keyDown(getSheet(), { key: "Enter" });

      expect(onClose).not.toHaveBeenCalled();
    });
  });
});
