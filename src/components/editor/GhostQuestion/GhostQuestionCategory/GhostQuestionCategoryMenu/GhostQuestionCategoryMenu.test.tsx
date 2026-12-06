import { fireEvent, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { GhostQuestionCategoryMenu } from "./GhostQuestionCategoryMenu";
import type { GhostQuestionCategoryMenuProps } from "./GhostQuestionCategoryMenu.types";

const renderMenu = (props: Partial<GhostQuestionCategoryMenuProps> = {}) => {
  const onPick = vi.fn();

  renderWithI18n(
    <GhostQuestionCategoryMenu
      menuId="menu"
      menuRef={createRef()}
      categories={[
        { id: "transport", name: "Transport" },
        { id: "finance", name: "Finanse" },
      ]}
      categoryId="finance"
      onPick={onPick}
      {...props}
    />,
  );

  return { onPick };
};

describe("<GhostQuestionCategoryMenu />", () => {
  describe("given the quiz's categories", () => {
    it("lists them, then 'Bez kategorii', with the current one checked and focused", () => {
      renderMenu();

      const choices = screen.getAllByRole("menuitemradio");

      expect(
        screen.getByRole("menu", { name: "Kategoria nowego pytania" }),
      ).toBeTruthy();
      expect(choices.map((choice) => choice.textContent)).toEqual([
        "Transport",
        "Finanse",
        "Bez kategorii",
      ]);
      expect(choices[1].getAttribute("aria-checked")).toBe("true");
      expect(document.activeElement).toBe(choices[1]);
    });
  });

  describe("given no category", () => {
    it("checks 'Bez kategorii'", () => {
      renderMenu({ categoryId: null });

      expect(
        screen
          .getByRole("menuitemradio", { name: "Bez kategorii" })
          .getAttribute("aria-checked"),
      ).toBe("true");
    });
  });

  describe("when a choice is pressed", () => {
    it("picks its category, or none", () => {
      const { onPick } = renderMenu();

      fireEvent.click(screen.getByRole("menuitemradio", { name: "Transport" }));
      fireEvent.click(
        screen.getByRole("menuitemradio", { name: "Bez kategorii" }),
      );

      expect(onPick.mock.calls).toEqual([["transport"], [null]]);
    });
  });
});
