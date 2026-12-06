import { fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuestionMenu } from "./QuestionMenu";
import type { QuestionMenuProps } from "./QuestionMenu.types";

const setup = (props: Partial<QuestionMenuProps> = {}) => {
  const handlers = {
    onDuplicate: vi.fn(),
    onMove: vi.fn(),
    onDelete: vi.fn(),
  };

  renderWithI18n(<QuestionMenu number={2} canMove {...handlers} {...props} />);

  return handlers;
};

const pressAsPhone = (matches: boolean) => {
  window.matchMedia = vi.fn(() => ({
    matches,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })) as never;
};

describe("<QuestionMenu />", () => {
  const { matchMedia } = window;

  afterEach(() => {
    window.matchMedia = matchMedia;
  });

  describe("given a question", () => {
    it("is a closed button named after it", () => {
      setup();

      const button = screen.getByRole("button", { name: "Więcej: pytanie 2" });

      expect(button).toHaveAttribute("aria-haspopup", "menu");
      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(button).not.toHaveAttribute("aria-controls");
      expect(screen.queryByRole("menu")).toBeNull();
    });
  });

  describe("when it is pressed on a computer", () => {
    it("opens the menu under the button", () => {
      pressAsPhone(false);
      setup();

      fireEvent.click(
        screen.getByRole("button", { name: "Więcej: pytanie 2" }),
      );

      const menu = screen.getByRole("menu", { name: "Pytanie 2" });
      const button = screen.getByRole("button", { name: /Więcej/ });

      expect(button).toHaveAttribute("aria-expanded", "true");
      expect(button).toHaveAttribute("aria-controls", menu.id);
      expect(menu).toHaveClass("absolute");
      expect(screen.queryByRole("button", { name: "Zamknij" })).toBeNull();
    });
  });

  describe("when it is pressed on a phone", () => {
    it("opens a sheet from the bottom", () => {
      pressAsPhone(true);
      setup();

      fireEvent.click(
        screen.getByRole("button", { name: "Więcej: pytanie 2" }),
      );

      expect(screen.getByRole("menu", { name: "Pytanie 2" })).toHaveClass(
        "fixed",
      );
      expect(screen.getByRole("button", { name: "Zamknij" })).toBeVisible();
    });
  });

  describe("given a quiz with categories", () => {
    it("offers duplicate, move and delete, and each acts", () => {
      const { onDuplicate, onMove, onDelete } = setup();

      for (const name of [
        "Duplikuj pytanie",
        "Przenieś do kategorii",
        "Usuń pytanie",
      ]) {
        fireEvent.click(screen.getByRole("button", { name: /Więcej/ }));
        fireEvent.click(screen.getByRole("menuitem", { name }));
      }

      expect(onDuplicate).toHaveBeenCalledTimes(1);
      expect(onMove).toHaveBeenCalledTimes(1);
      expect(onDelete).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole("menu")).toBeNull();
    });
  });

  describe("given a quiz without categories", () => {
    it("does not offer to move the question", () => {
      setup({ canMove: false });

      fireEvent.click(screen.getByRole("button", { name: /Więcej/ }));

      expect(
        screen.queryByRole("menuitem", { name: "Przenieś do kategorii" }),
      ).toBeNull();
    });
  });

  describe("when Escape is pressed in the open menu", () => {
    it("closes it and gives the focus back to the button", () => {
      setup();
      const button = screen.getByRole("button", { name: /Więcej/ });

      fireEvent.click(button);
      fireEvent.keyDown(screen.getAllByRole("menuitem")[0], { key: "Escape" });

      expect(screen.queryByRole("menu")).toBeNull();
      expect(document.activeElement).toBe(button);
    });
  });
});
