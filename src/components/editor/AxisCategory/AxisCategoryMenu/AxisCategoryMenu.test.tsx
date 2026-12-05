import { fireEvent, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AxisCategoryMenu } from "./AxisCategoryMenu";
import type { AxisCategoryMenuProps } from "./AxisCategoryMenu.types";

const renderMenu = (props: Partial<AxisCategoryMenuProps> = {}) => {
  const onPick = vi.fn();
  const onGroupLeadChange = vi.fn();

  renderWithI18n(
    <AxisCategoryMenu
      menuId="menu"
      menuRef={createRef()}
      categories={[
        { id: "transport", name: "Transport" },
        { id: "finance", name: "Finanse" },
      ]}
      categoryId="transport"
      isGroupLead={false}
      onPick={onPick}
      onGroupLeadChange={onGroupLeadChange}
      {...props}
    />,
  );

  return { onPick, onGroupLeadChange };
};

describe("<AxisCategoryMenu />", () => {
  describe("given the quiz's categories", () => {
    it("lists them, then 'Bez kategorii', a line and the group lead switch", () => {
      renderMenu();

      const menu = screen.getByRole("menu", { name: "Kategoria osi" });

      expect(
        [...menu.children].map(
          (child) => child.getAttribute("role") ?? child.tagName,
        ),
      ).toEqual([
        "menuitemradio",
        "menuitemradio",
        "menuitemradio",
        "separator",
        "menuitemcheckbox",
      ]);
      expect(menu.className).toContain("origin-top-left");
    });

    it("checks the current category and puts the focus on it", () => {
      renderMenu({ categoryId: "finance" });

      const current = screen.getByRole("menuitemradio", { name: "Finanse" });

      expect(current.getAttribute("aria-checked")).toBe("true");
      expect(document.activeElement).toBe(current);
    });
  });

  describe("given no category", () => {
    it("checks 'Bez kategorii' and disables the switch", () => {
      renderMenu({ categoryId: null });

      expect(
        screen
          .getByRole("menuitemradio", { name: "Bez kategorii" })
          .getAttribute("aria-checked"),
      ).toBe("true");
      expect(
        screen.getByRole("menuitemcheckbox").getAttribute("aria-disabled"),
      ).toBe("true");
    });
  });

  describe("when a choice is pressed", () => {
    it("picks the category, or none", () => {
      const { onPick } = renderMenu();

      fireEvent.click(screen.getByRole("menuitemradio", { name: "Finanse" }));
      fireEvent.click(
        screen.getByRole("menuitemradio", { name: "Bez kategorii" }),
      );

      expect(onPick.mock.calls).toEqual([["finance"], [null]]);
    });
  });

  describe("when the switch is pressed", () => {
    it("turns the group lead on or off", () => {
      const { onGroupLeadChange } = renderMenu({ isGroupLead: true });

      fireEvent.click(screen.getByRole("menuitemcheckbox"));

      expect(onGroupLeadChange).toHaveBeenCalledWith(false);
    });
  });
});
