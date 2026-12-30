import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuestionCardHead } from "./QuestionCardHead";
import type { QuestionCardHeadProps } from "./QuestionCardHead.types";

const CATEGORIES = [
  { id: "transport", name: "Transport" },
  { id: "finance", name: "Finanse" },
];

const setup = (props: Partial<QuestionCardHeadProps> = {}) => {
  const handlers = {
    onToggle: vi.fn(),
    onCategoryChange: vi.fn(),
    onDuplicate: vi.fn(),
    onDelete: vi.fn(),
  };

  renderWithI18n(
    <QuestionCardHead
      number={2}
      categoryId="finance"
      categories={CATEGORIES}
      isExpanded={false}
      bodyId="body"
      isReadOnly={false}
      handleProps={{ "aria-label": "Przeciągnij: pytanie 2", ref: vi.fn() }}
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

describe("<QuestionCardHead />", () => {
  describe("given an editable card in a quiz with categories", () => {
    it("shows the grip, 'Pytanie n', the category pill and the menu", () => {
      setup();

      expect(
        screen.getByRole("button", { name: "Przeciągnij: pytanie 2" }),
      ).toBeVisible();
      expect(screen.getByRole("button", { name: "Pytanie 2" })).toBeVisible();
      expect(
        screen.getByRole("button", { name: "Kategoria pytania 2: Finanse" }),
      ).toBeVisible();
      expect(
        screen.getByRole("button", { name: "Więcej: pytanie 2" }),
      ).toBeVisible();
    });
  });

  describe("given a collapsed card", () => {
    it("has a closed toggle that controls nothing", () => {
      setup();

      const toggle = screen.getByRole("button", { name: "Pytanie 2" });

      expect(toggle).toHaveAttribute("aria-expanded", "false");
      expect(toggle).not.toHaveAttribute("aria-controls");
    });
  });

  describe("given an expanded card", () => {
    it("has an open toggle that controls the body", () => {
      setup({ isExpanded: true });

      const toggle = screen.getByRole("button", { name: "Pytanie 2" });

      expect(toggle).toHaveAttribute("aria-expanded", "true");
      expect(toggle).toHaveAttribute("aria-controls", "body");
    });
  });

  describe("when 'Pytanie n' is pressed", () => {
    it("toggles the card", () => {
      const { onToggle } = setup();

      fireEvent.click(screen.getByRole("button", { name: "Pytanie 2" }));

      expect(onToggle).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a card that cannot be moved", () => {
    it("has no grip", () => {
      setup({ handleProps: undefined });

      expect(screen.queryByRole("button", { name: /Przeciągnij/ })).toBeNull();
    });
  });

  describe("given a quiz without categories", () => {
    it("has no pill and no move item in the menu", () => {
      setup({ categories: [] });

      expect(screen.queryByRole("button", { name: /Kategoria/ })).toBeNull();

      fireEvent.click(screen.getByRole("button", { name: /Więcej/ }));

      expect(
        screen.queryByRole("menuitem", { name: "Przenieś do kategorii" }),
      ).toBeNull();
    });
  });

  describe("when a category is picked from the pill", () => {
    it("reports it", () => {
      const { onCategoryChange } = setup();

      fireEvent.click(screen.getByRole("button", { name: /Kategoria/ }));
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Transport" }));

      expect(onCategoryChange).toHaveBeenCalledWith("transport");
    });
  });

  describe("when 'Przenieś do kategorii' is chosen in the menu", () => {
    it("opens the pill's list", () => {
      setup();

      fireEvent.click(screen.getByRole("button", { name: /Więcej/ }));
      fireEvent.click(
        screen.getByRole("menuitem", { name: "Przenieś do kategorii" }),
      );

      expect(
        screen.getByRole("menu", { name: "Kategoria pytania 2" }),
      ).toBeVisible();
    });
  });

  describe("when duplicate or delete is chosen in the menu", () => {
    it("reports each", () => {
      const { onDuplicate, onDelete } = setup();

      fireEvent.click(screen.getByRole("button", { name: /Więcej/ }));
      fireEvent.click(
        screen.getByRole("menuitem", { name: "Duplikuj pytanie" }),
      );
      fireEvent.click(screen.getByRole("button", { name: /Więcej/ }));
      fireEvent.click(screen.getByRole("menuitem", { name: "Usuń pytanie" }));

      expect(onDuplicate).toHaveBeenCalledTimes(1);
      expect(onDelete).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a card in review", () => {
    it("keeps only the number and a disabled pill: no grip, no menu", () => {
      setup({ isReadOnly: true });

      expect(screen.queryByRole("button", { name: /Przeciągnij/ })).toBeNull();
      expect(screen.queryByRole("button", { name: /Więcej/ })).toBeNull();
      expect(screen.getByRole("button", { name: /Kategoria/ })).toBeDisabled();
      expect(screen.getByRole("button", { name: "Pytanie 2" })).toBeVisible();
    });

    it("starts with the number, without an empty place for the grip", () => {
      setup({ isReadOnly: true });

      const number = screen.getByRole("button", { name: "Pytanie 2" });

      expect(number.closest("div")?.firstElementChild).toContainElement(number);
    });
  });
});
