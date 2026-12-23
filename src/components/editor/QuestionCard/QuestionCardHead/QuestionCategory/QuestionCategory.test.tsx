import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useMenuPopover } from "@/utils/menu/useMenuPopover";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuestionCategory } from "./QuestionCategory";
import type { QuestionCategoryProps } from "./QuestionCategory.types";

type WrapperProps = Omit<QuestionCategoryProps, "menu">;

const CATEGORIES = [
  { id: "transport", name: "Transport" },
  { id: "finance", name: "Finanse" },
];

// The card owns the menu; a wrapper stands in for it.
const Wrapper = (props: WrapperProps) => {
  const menu = useMenuPopover();

  return <QuestionCategory {...props} menu={menu} />;
};

const setup = (props: Partial<WrapperProps> = {}) => {
  const onPick = vi.fn();

  renderWithI18n(
    <Wrapper
      number={2}
      categoryId="finance"
      categories={CATEGORIES}
      isDisabled={false}
      onPick={onPick}
      {...props}
    />,
  );

  return { onPick };
};

describe("<QuestionCategory />", () => {
  describe("given a question in a category", () => {
    it("is a closed pill with the category's name in bold", () => {
      setup();

      const pill = screen.getByRole("button", {
        name: "Kategoria pytania 2: Finanse",
      });

      expect(pill).toHaveAttribute("title", "Finanse");
      expect(pill).toHaveAttribute("aria-haspopup", "menu");
      expect(pill).toHaveAttribute("aria-expanded", "false");
      expect(pill).not.toHaveAttribute("aria-controls");
      expect(screen.getByText("Finanse")).toHaveClass("font-bold");
      expect(screen.queryByRole("menu")).toBeNull();
    });
  });

  describe("given a question without a category", () => {
    it("says 'Bez kategorii' in plain grey", () => {
      setup({ categoryId: null });

      expect(screen.getByText("Bez kategorii")).toHaveClass(
        "font-normal",
        "text-gi-dark-gray",
      );
    });
  });

  describe("given a category without a name", () => {
    it("says that it has none", () => {
      setup({ categoryId: "new", categories: [{ id: "new", name: "" }] });

      expect(screen.getByText("Kategoria bez nazwy")).toBeVisible();
    });
  });

  describe("given a category that is not among the quiz's", () => {
    it("falls back to 'Bez kategorii'", () => {
      setup({ categoryId: "gone" });

      expect(
        screen.getByRole("button", {
          name: "Kategoria pytania 2: Bez kategorii",
        }),
      ).toBeVisible();
    });
  });

  describe("when the pill is pressed", () => {
    it("opens the menu with the current category checked", () => {
      setup();

      fireEvent.click(screen.getByRole("button", { name: /Kategoria/ }));

      const menu = screen.getByRole("menu", { name: "Kategoria pytania 2" });
      const pill = screen.getByRole("button", { name: /Kategoria pytania 2:/ });

      expect(menu).toBeVisible();
      expect(pill).toHaveAttribute("aria-expanded", "true");
      expect(pill).toHaveAttribute("aria-controls", menu.id);
      expect(
        screen.getByRole("menuitemradio", { name: "Finanse" }),
      ).toHaveAttribute("aria-checked", "true");
    });

    it("checks 'Bez kategorii' for a question without a category", () => {
      setup({ categoryId: null });

      fireEvent.click(screen.getByRole("button", { name: /Kategoria/ }));

      expect(
        screen.getByRole("menuitemradio", { name: "Bez kategorii" }),
      ).toHaveAttribute("aria-checked", "true");
    });

    it("shows the chevron turned over", () => {
      setup();
      const pill = screen.getByRole("button", { name: /Kategoria/ });

      fireEvent.click(pill);

      expect(pill.querySelector("[aria-hidden]")).toHaveClass("rotate-180");
    });
  });

  describe("when a category is picked", () => {
    it("reports it and closes the menu", () => {
      const { onPick } = setup();

      fireEvent.click(screen.getByRole("button", { name: /Kategoria/ }));
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Transport" }));

      expect(onPick).toHaveBeenCalledWith("transport");
      expect(screen.queryByRole("menu")).toBeNull();
    });
  });

  describe("when 'Bez kategorii' is picked", () => {
    it("reports null", () => {
      const { onPick } = setup();

      fireEvent.click(screen.getByRole("button", { name: /Kategoria/ }));
      fireEvent.click(
        screen.getByRole("menuitemradio", { name: "Bez kategorii" }),
      );

      expect(onPick).toHaveBeenCalledWith(null);
    });
  });

  describe("when Escape is pressed in the open menu", () => {
    it("closes it", () => {
      setup();

      fireEvent.click(screen.getByRole("button", { name: /Kategoria/ }));
      fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });

      expect(screen.queryByRole("menu")).toBeNull();
    });
  });

  describe("given a disabled pill", () => {
    it("cannot be pressed and has no chevron", () => {
      setup({ isDisabled: true });

      const pill = screen.getByRole("button", { name: /Kategoria/ });

      expect(pill).toBeDisabled();
      expect(pill.querySelector("[aria-hidden]")).toBeNull();
    });
  });
});
